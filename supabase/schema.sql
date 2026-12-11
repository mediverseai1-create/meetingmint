-- Run once in the Supabase SQL editor.
create table public.workspaces (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references auth.users on delete cascade,
  name text not null default 'My workspace',
  website text not null default '',
  pitch text not null default '',
  icp jsonb,
  plan text not null default 'free' check (plan in ('free','pro','team','enterprise')),
  credits int not null default 1000 check (credits >= 0),
  created_at timestamptz not null default now()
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
$$ select id from public.workspaces where owner_id = auth.uid() $$;

create policy "read own workspace" on public.workspaces for select using (owner_id = auth.uid());
create policy "edit own workspace" on public.workspaces for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());
-- Users may edit profile fields only; plan and credits are server controlled.
revoke insert, update, delete on public.workspaces from anon, authenticated;
grant update (name, website, pitch) on public.workspaces to authenticated;

create policy "own people" on public.people for all using (workspace_id = public.my_workspace()) with check (workspace_id = public.my_workspace());
create policy "own tasks" on public.tasks for all using (workspace_id = public.my_workspace()) with check (workspace_id = public.my_workspace());
create policy "read own drafts" on public.drafts for select using (workspace_id = public.my_workspace());

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as
$$ begin insert into public.workspaces (owner_id) values (new.id); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Atomic credit spend/refund, callable only with the service role.
create or replace function public.spend_credits(ws uuid, amount int) returns boolean language plpgsql security definer set search_path = '' as
$$ begin update public.workspaces set credits = credits - amount where id = ws and credits >= amount; return found; end $$;
revoke execute on function public.spend_credits(uuid, int) from public, anon, authenticated;
grant execute on function public.spend_credits(uuid, int) to service_role;

-- To activate a paid plan after you have confirmed payment with your provider:
-- update public.workspaces set plan = 'pro', credits = 5000 where owner_id = (select id from auth.users where email = 'customer@example.com');

-- Demo requests: written by the server only (RLS on, no policies).
create table public.demo_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, message text not null default '',
  created_at timestamptz not null default now()
);
alter table public.demo_requests enable row level security;
