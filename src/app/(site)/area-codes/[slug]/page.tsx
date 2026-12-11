import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { allCodes, localTime, states } from "@/content/areaCodes";
import { Cta, Faq } from "@/components/blocks";

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => {
  const state = states.find((s) => s.slug === slug);
  if (state) return { title: `${state.name} area codes`, name: state.name, codes: state.codes, state };
  const code = allCodes.find((c) => c.code === slug);
  return code && { title: `${code.code} area code (${code.state})`, name: `the ${code.code} area code`, codes: [code], state: states.find((s) => s.slug === code.slug)! };
};
export async function generateMetadata({ params }: Props) { return { title: find((await params).slug)?.title }; }

export default async function AreaPage({ params }: Props) {
  await connection(); // local times are live
  const page = find((await params).slug);
  if (!page) notFound();
  const zoneNames = [...new Set(page.codes.map((c) => c.label))].join(" and ");
  return (
    <>
      <section className="green py-20 text-center"><div className="wrap"><h1 className="h1">{page.title}</h1><p className="mt-4 text-white/80">{zoneNames} time.</p></div></section>
      <section className="py-16"><div className="wrap max-w-[820px]">
        <table className="w-full text-left"><thead className="text-black/50"><tr><th className="py-2">Code</th><th>Time zone</th><th>Local time now</th></tr></thead>
          <tbody>{page.codes.map((c) => <tr key={c.code} className="border-t border-black/10"><td className="py-2 font-semibold"><Link className="text-sea" href={`/area-codes/${c.code}`}>{c.code}</Link></td><td>{c.label}</td><td>{localTime(c.zone)}</td></tr>)}</tbody></table>
        <p className="mt-8 flex gap-6 text-sea"><Link href={`/area-codes/${page.state.slug}`}>All {page.state.name} codes</Link><Link href="/area-codes">All states</Link></p>
      </div></section>
      <Faq title="Questions" items={[
        [`What time zone is ${page.name} in?`, `${zoneNames} time. Boundaries and mobile numbers mean a person may be elsewhere, so confirm when you can.`],
        ["When can I call?", "Calling-hour rules differ by state and by type of call. Check the law that applies to you before dialling."],
      ]} />
      <Cta title="Calling this area?" text="Keep your queue, scripts and follow-ups together." />
    </>
  );
}
