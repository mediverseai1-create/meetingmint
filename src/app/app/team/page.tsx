import { requireWorkspace } from "@/lib/session";
import { acceptInvite, invite, removeMember, revokeInvite } from "../actions";

export default async function Team({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const { supabase, workspace, user } = await requireWorkspace();
  const owner = workspace.owner_id === user.id;
  const [{ data: members }, { data: invites }, { data: mine }] = await Promise.all([
    supabase.from("members").select("user_id,email").order("created_at"),
    supabase.from("invites").select("email").order("created_at"),
    supabase.rpc("my_invites"),
  ]);
  const team = workspace.plan === "team" || workspace.plan === "enterprise";
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-3xl font-semibold">Team</h1>
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {(mine as { workspace_id: string; name: string }[] | null)?.map((i) => (
        <form key={i.workspace_id} action={acceptInvite.bind(null, i.workspace_id)} className="panel flex items-center justify-between gap-3">
          <span>You are invited to <b>{i.name}</b>. Your current records stay in your own workspace.</span><button className="btn btn-sm btn-dark">Join</button>
        </form>
      ))}
      <div className="panel">
        <p className="text-sm text-black/55">{members?.length ?? 0} of {workspace.seats} seats used</p>
        {members?.map((m) => (
          <div key={m.user_id} className="flex justify-between border-b border-black/5 py-3 text-sm"><span>{m.email}</span>
            {owner && m.user_id !== user.id && <form action={removeMember.bind(null, m.user_id)}><button className="text-red-700">Remove</button></form>}</div>
        ))}
        {owner && invites?.map((i) => (
          <div key={i.email} className="flex justify-between py-3 text-sm text-black/55"><span>{i.email} (invited)</span><form action={revokeInvite.bind(null, i.email)}><button>Cancel</button></form></div>
        ))}
      </div>
      {owner && team && (
        <form action={invite} className="panel flex flex-wrap gap-3"><input name="email" type="email" required className="field flex-1" placeholder="Colleague's email" aria-label="Email" /><button className="btn btn-sm btn-dark">Invite</button>
          <p className="w-full text-sm text-black/55">No email is sent. Ask them to sign up with this address, then open Team to join.</p></form>
      )}
      {!team && <p className="panel text-sm">Inviting colleagues needs the Team plan.</p>}
    </div>
  );
}
