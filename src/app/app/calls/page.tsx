import { requireWorkspace } from "@/lib/session";
import { logCall } from "../actions";

export default async function Calls() {
  const { supabase } = await requireWorkspace();
  const [{ data: people }, { data: scripts }] = await Promise.all([
    supabase.from("people").select("id,name,title,company,phone,notes,stage").neq("phone", "").in("stage", ["new", "contacted", "replied"]).order("created_at").limit(50),
    supabase.from("drafts").select("person_id,content").eq("kind", "script").order("created_at", { ascending: false }).limit(200),
  ]);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-3xl font-semibold">Call Queue</h1>
      <p className="text-sm text-black/55">People with a phone number who are not booked or closed. Dialling uses your phone or softphone.</p>
      {people?.map((p) => {
        const script = scripts?.find((s) => s.person_id === p.id)?.content as Record<string, string> | undefined;
        return (
          <div key={p.id} className="panel">
            <div className="flex flex-wrap justify-between gap-3">
              <div><b>{p.name}</b> <span className="text-black/50">{p.title} {p.company}</span><p className="text-sm text-black/65">{p.notes}</p></div>
              <a className="btn btn-sm btn-dark" href={`tel:${p.phone}`}>Call {p.phone}</a>
            </div>
            {script && <div className="mt-3 rounded-lg bg-black/5 p-3 text-sm"><p>{script.opener}</p><p>{script.reason}</p><p>{script.question}</p><p>{script.close}</p></div>}
            <form action={logCall.bind(null, p.id)} className="mt-3 flex flex-wrap gap-2">
              {["No answer", "Voicemail", "Spoke", "Booked"].map((o) => <button key={o} name="outcome" value={o} className="btn btn-sm btn-ghost">{o}</button>)}
            </form>
          </div>
        );
      })}
      {!people?.length && <p className="panel text-sm text-black/55">Add people with phone numbers to build a queue.</p>}
    </div>
  );
}
