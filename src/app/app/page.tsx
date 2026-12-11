import Link from "next/link";
import { requireWorkspace } from "@/lib/session";

export default async function MyDay() {
  const { supabase, workspace } = await requireWorkspace();
  const stages = ["new", "contacted", "replied", "booked", "closed"];
  const [counts, { data: tasks }, { data: drafts }] = await Promise.all([
    Promise.all(stages.map(async (s) => (await supabase.from("people").select("id", { count: "exact", head: true }).eq("stage", s)).count ?? 0)),
    supabase.from("tasks").select("id,title,due").eq("done", false).order("due", { nullsFirst: false }).limit(8),
    supabase.from("drafts").select("id,kind,created_at").order("created_at", { ascending: false }).limit(6),
  ]);
  const max = Math.max(1, ...counts);
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <h1 className="text-3xl font-semibold">My Day</h1>
      {!workspace.icp && <p className="panel">Start by <Link className="font-semibold text-sea underline" href="/app/profile">describing your ideal customer</Link>.</p>}
      <section className="panel">
        <h2 className="font-semibold">Pipeline</h2>
        {stages.map((s, i) => (
          <div key={s} className="mt-3 grid grid-cols-[90px_1fr_40px] items-center gap-3 text-sm capitalize">
            <span>{s}</span><span className="h-3 rounded bg-black/5"><span className="block h-full rounded bg-sea" style={{ width: `${(counts[i] / max) * 100}%` }} /></span><span>{counts[i]}</span>
          </div>
        ))}
      </section>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="panel"><h2 className="font-semibold">Open tasks</h2>
          {tasks?.length ? tasks.map((t) => <p key={t.id} className="mt-3 flex justify-between gap-3 text-sm"><span>{t.title}</span><span className="text-black/45">{t.due}</span></p>) : <p className="mt-3 text-sm text-black/50">Nothing due.</p>}
          <Link href="/app/tasks" className="mt-4 inline-block text-sm text-sea">All tasks →</Link></section>
        <section className="panel"><h2 className="font-semibold">Recent AI work</h2>
          {drafts?.length ? drafts.map((d) => <p key={d.id} className="mt-3 flex justify-between text-sm capitalize"><span>{d.kind}</span><span className="text-black/45">{d.created_at.slice(0, 10)}</span></p>) : <p className="mt-3 text-sm text-black/50">Nothing generated yet.</p>}
          <Link href="/app/assistant" className="mt-4 inline-block text-sm text-sea">Open assistant →</Link></section>
      </div>
    </div>
  );
}
