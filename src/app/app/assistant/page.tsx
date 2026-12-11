import { requireWorkspace } from "@/lib/session";
import { Generator, Result } from "../Generator";

export default async function Assistant() {
  const { supabase } = await requireWorkspace();
  const [{ data: people }, { data: drafts }] = await Promise.all([
    supabase.from("people").select("id,name,company").order("name").limit(500),
    supabase.from("drafts").select("*").neq("kind", "profile").order("created_at", { ascending: false }).limit(20),
  ]);
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-semibold">AI Assistant</h1>
      <p className="text-sm text-black/55">Works from your profile, contact notes and what you type. It does not browse the web, so check facts before sending.</p>
      <Generator tasks={["research", "email", "script"]} people={people ?? []} />
      <h2 className="text-xl font-semibold">History</h2>
      {drafts?.length ? drafts.map((d) => <details key={d.id} className="panel"><summary className="cursor-pointer capitalize">{d.kind} · {d.created_at.slice(0, 10)}</summary><div className="mt-4"><Result content={d.content} /></div></details>) : <p className="text-sm text-black/50">Nothing yet.</p>}
    </div>
  );
}
