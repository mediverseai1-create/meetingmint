-- Run once in the Supabase SQL editor.
create table public.workspaces (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references auth.users on delete cascade,
  name text not null default 'My workspace',
  website text not null default '',
  pitch text not null default '',
  icp jsonb,
  plan text not null default 'free' check (plan in ('free','starter','pro','team','enterprise')),
  credits int not null default 1000 check (credits >= 0),
  seats int not null default 1 check (seats between 1 and 500),
  created_at timestamptz not null default now()
);
create table public.members (
  user_id uuid primary key references auth.users on delete cascade,
  workspace_id uuid not null references public.workspaces on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);
create index on public.members (workspace_id);
create table public.invites (
  workspace_id uuid not null references public.workspaces on delete cascade,
  email text not null check (email = lower(email)),
  created_at timestamptz not null default now(),
  primary key (workspace_id, email)
);
create table public.people (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces on delete cascade,
  name text not null check (char_length(name) between 1 and 200),
  title text not null default '', company text not null default '',
  email text not null default '', phone text not null default '', notes text not null default '',
  stage text not null default 'new' check (stage in ('new','contacted','replied','booked','closed')),
  created_at timestamptz not null default now()
);
create index on public.people (workspace_id, created_at desc);
create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces on delete cascade,
  title text not null check (char_length(title) between 1 and 300),
  due date, done boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.tasks (workspace_id, done, due);
create table public.drafts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces on delete cascade,
  person_id uuid references public.people on delete set null,
  kind text not null, content jsonb not null, credits int not null,
  created_at timestamptz not null default now()
);
create index on public.drafts (workspace_id, created_at desc);

alter table public.workspaces enable row level security;
alter table public.people enable row level security;
alter table public.tasks enable row level security;
alter table public.drafts enable row level security;

create or replace function public.my_workspace() returns uuid language sql stable security definer set search_path = '' as
$$ select workspace_id from public.members where user_id = auth.uid() $$;
create or replace function public.is_owner(ws uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.workspaces where id = ws and owner_id = auth.uid()) $$;

alter table public.members enable row level security;
alter table public.invites enable row level security;

create policy "read my workspace" on public.workspaces for select using (id = public.my_workspace());
create policy "owner edits workspace" on public.workspaces for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());
-- Owners may edit profile fields only; plan, seats and credits are server controlled.
revoke insert, update, delete on public.workspaces from anon, authenticated;
grant update (name, website, pitch) on public.workspaces to authenticated;

create policy "see teammates" on public.members for select using (workspace_id = public.my_workspace());
create policy "owner removes members" on public.members for delete using (public.is_owner(workspace_id) and user_id <> auth.uid());
revoke insert, update on public.members from anon, authenticated;

create policy "owner manages invites" on public.invites for all using (public.is_owner(workspace_id)) with check (public.is_owner(workspace_id));

-- Invites waiting for the signed-in user's confirmed email.
create or replace function public.my_invites() returns table (workspace_id uuid, name text) language sql stable security definer set search_path = '' as
$$ select i.workspace_id, w.name from public.invites i join public.workspaces w on w.id = i.workspace_id
   join auth.users u on u.id = auth.uid() and u.email_confirmed_at is not null and lower(u.email) = i.email $$;

create or replace function public.accept_invite(ws uuid) returns boolean language plpgsql security definer set search_path = '' as
$$
declare mail text; cap int; used int;
begin
  select lower(email) into mail from auth.users where id = auth.uid() and email_confirmed_at is not null;
  if mail is null or not exists (select 1 from public.invites i where i.workspace_id = ws and i.email = mail) then return false; end if;
  select w.seats into cap from public.workspaces w where w.id = ws and w.plan in ('team','enterprise') for update;
  if cap is null then return false; end if;
  -- Owners with teammates must remove them before joining another team.
  if exists (select 1 from public.members m join public.workspaces w on w.id = m.workspace_id where w.owner_id = auth.uid() and m.user_id <> auth.uid()) then return false; end if;
  select count(*) into used from public.members m where m.workspace_id = ws;
  if used >= cap then return false; end if;
  update public.members m set workspace_id = ws where m.user_id = auth.uid();
  delete from public.invites i where i.workspace_id = ws and i.email = mail;
  return true;
end $$;

-- A removed member goes back to their own workspace.
create or replace function public.restore_member() returns trigger language plpgsql security definer set search_path = '' as
$$ begin
  insert into public.members (user_id, workspace_id, email)
  select old.user_id, w.id, old.email from public.workspaces w join auth.users u on u.id = w.owner_id where w.owner_id = old.user_id
  on conflict do nothing;
  return old;
end $$;
create trigger on_member_removed after delete on public.members for each row execute function public.restore_member();

create policy "own people" on public.people for all using (workspace_id = public.my_workspace()) with check (workspace_id = public.my_workspace());
create policy "own tasks" on public.tasks for all using (workspace_id = public.my_workspace()) with check (workspace_id = public.my_workspace());
create policy "read own drafts" on public.drafts for select using (workspace_id = public.my_workspace());

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as
$$
declare ws uuid;
begin
  insert into public.workspaces (owner_id) values (new.id) returning id into ws;
  insert into public.members (user_id, workspace_id, email) values (new.id, ws, lower(coalesce(new.email, '')));
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Atomic credit spend/refund, callable only with the service role.
create or replace function public.spend_credits(ws uuid, amount int) returns boolean language plpgsql security definer set search_path = '' as
$$ begin update public.workspaces set credits = credits - amount where id = ws and credits >= amount; return found; end $$;
revoke execute on function public.spend_credits(uuid, int) from public, anon, authenticated;
grant execute on function public.spend_credits(uuid, int) to service_role;

-- To activate a paid plan after you have confirmed payment with your provider:
-- Team: set plan = 'team', seats = 3, credits = 15000. Add credits again each month the customer pays.
-- update public.workspaces set plan = 'starter', credits = 3000 where owner_id = (select id from auth.users where email = 'customer@example.com');

-- Demo requests: written by the server only (RLS on, no policies).
create table public.demo_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, message text not null default '',
  created_at timestamptz not null default now()
);
alter table public.demo_requests enable row level security;

-- Explicit privileges. Some projects do not grant these automatically; row level security still applies.
grant usage on schema public to anon, authenticated, service_role;
revoke all on public.workspaces, public.members, public.invites, public.people, public.tasks, public.drafts, public.demo_requests from anon, authenticated;
grant all on public.workspaces, public.members, public.invites, public.people, public.tasks, public.drafts, public.demo_requests to service_role;
grant select on public.workspaces, public.members, public.drafts to authenticated;
grant update (name, website, pitch) on public.workspaces to authenticated;
grant delete on public.members to authenticated;
grant select, insert, update, delete on public.invites, public.people, public.tasks to authenticated;
