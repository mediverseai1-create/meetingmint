import Link from "next/link";
import { allCodes, localTime, states } from "@/content/areaCodes";
import { Cta } from "@/components/blocks";

export const metadata = { title: "Area Code Lookup" };

export default async function AreaCodes({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? "").trim().toLowerCase();
  const rows = q ? allCodes.filter((c) => c.code.startsWith(q) || c.state.toLowerCase().includes(q)) : [];
  return (
    <>
      <section className="green py-20 text-center"><div className="wrap"><h1 className="h1">Free area code lookup</h1><p className="mt-4 text-white/80">US codes by state with the local time. Check recent overlays with the official numbering authority.</p>
        <form className="mx-auto mt-8 flex max-w-md gap-2"><input name="q" defaultValue={q} className="field" placeholder="Code or state" aria-label="Code or state" /><button className="btn btn-sm btn-lime">Look up</button></form></div></section>
      <section className="py-16"><div className="wrap">
        {q && (rows.length ? (
          <ul className="mb-12 grid gap-3 md:grid-cols-3">{rows.map((c) => <li key={c.code} className="panel"><Link href={`/area-codes/${c.code}`} className="text-2xl font-semibold text-sea">{c.code}</Link><p>{c.state}</p><p className="text-black/55">{localTime(c.zone)} {c.label}</p></li>)}</ul>
        ) : <p className="mb-12">No match for “{q}”.</p>)}
        <h2 className="h2 mb-8">US area codes by state</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">{states.map((s) => <li key={s.slug}><Link href={`/area-codes/${s.slug}`} className="panel block hover:shadow-lg"><b>{s.name}</b><span className="block text-sm text-black/55">{s.codes.length} code{s.codes.length > 1 ? "s" : ""}</span></Link></li>)}</ul>
      </div></section>
      <Cta title="Know when to call. Then keep track of it." text="Queue your calls with notes beside each name." />
    </>
  );
}
