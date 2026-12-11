-- Run this if you already ran schema.sql and the app reports "permission denied".

-- Explicit privileges. Some projects do not grant these automatically; row level security still applies.
grant usage on schema public to anon, authenticated, service_role;
revoke all on public.workspaces, public.members, public.invites, public.people, public.tasks, public.drafts, public.demo_requests from anon, authenticated;
grant all on public.workspaces, public.members, public.invites, public.people, public.tasks, public.drafts, public.demo_requests to service_role;
grant select on public.workspaces, public.members, public.drafts to authenticated;
grant update (name, website, pitch) on public.workspaces to authenticated;
grant delete on public.members to authenticated;
grant select, insert, update, delete on public.invites, public.people, public.tasks to authenticated;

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


-- Allow the new plan names.
alter table public.workspaces drop constraint if exists workspaces_plan_check;
alter table public.workspaces add constraint workspaces_plan_check check (plan in ('free','starter','pro','team','enterprise'));
