import { requireWorkspace } from "@/lib/session";
import { addPerson, deletePerson, importPeople, setStage } from "../actions";

export default async function People({ searchParams }: { searchParams: Promise<{ q?: string; error?: string }> }) {
  const { q = "", error } = await searchParams;
  const { supabase } = await requireWorkspace();
  const term = q.replace(/[,()%*\\."]/g, " ").trim();
  let query = supabase.from("people").select("*").order("created_at", { ascending: false }).limit(200);
  if (term) query = query.or(`name.ilike.%${term}%,company.ilike.%${term}%,title.ilike.%${term}%`);
  const { data: people } = await query;
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-3xl font-semibold">People</h1><a className="btn btn-sm btn-ghost" href="/api/people/export" download>Export CSV</a></div>
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <div className="grid gap-6 lg:grid-cols-2">
        <form action={addPerson} className="panel grid grid-cols-2 gap-3">
          {["name", "title", "company", "email", "phone"].map((f) => <input key={f} name={f} className="field" placeholder={f} aria-label={f} required={f === "name"} />)}
          <textarea name="notes" className="field col-span-2" placeholder="Notes: what you know about them" aria-label="notes" />
          <button className="btn btn-sm btn-dark col-span-2">Add person</button>
        </form>
        <form action={importPeople} className="panel space-y-3">
          <h2 className="font-semibold">Import CSV</h2>
          <p className="text-sm text-black/55">Header row: name, title, company, email, phone, notes. Up to 1,000 rows.</p>
          <input type="file" name="file" accept=".csv" required aria-label="CSV file" className="field" />
          <button className="btn btn-sm btn-dark">Import</button>
        </form>
      </div>
      <form className="flex gap-2"><input name="q" defaultValue={q} className="field" placeholder="Search name, company or title" aria-label="Search" /><button className="btn btn-sm btn-ghost">Search</button></form>
      <div className="panel overflow-x-auto !p-0">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-black/5 text-black/55"><tr><th className="p-3">Name</th><th>Company</th><th>Contact</th><th>Stage</th><th /></tr></thead>
          <tbody>
            {people?.map((p) => (
              <tr key={p.id} className="border-t border-black/5">
                <td className="p-3"><b>{p.name}</b><br /><span className="text-black/50">{p.title}</span></td><td>{p.company}</td>
                <td>{p.email && <a className="block text-sea" href={`mailto:${p.email}`}>{p.email}</a>}{p.phone && <a className="block text-sea" href={`tel:${p.phone}`}>{p.phone}</a>}</td>
                <td><form action={setStage.bind(null, p.id)} className="flex gap-1"><select name="stage" defaultValue={p.stage} key={p.stage} className="field !w-32 !py-1" aria-label="Stage">{["new", "contacted", "replied", "booked", "closed"].map((s) => <option key={s}>{s}</option>)}</select><button className="text-sea">Save</button></form></td>
                <td><form action={deletePerson.bind(null, p.id)}><button className="px-3 text-red-700">Delete</button></form></td>
              </tr>
            ))}
            {!people?.length && <tr><td colSpan={5} className="p-8 text-center text-black/50">No people yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
