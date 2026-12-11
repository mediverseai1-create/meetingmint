import Link from "next/link";
import { tools } from "@/content/nav";
import { Cta } from "@/components/blocks";
export const metadata = { title: "Free Tools" };
export default function Tools() {
  return (
    <>
      <section className="green py-24 text-center"><div className="wrap"><h1 className="h1">Free tools for sellers</h1><p className="mt-5 text-white/80">No account needed.</p></div></section>
      <section className="py-20"><div className="wrap grid gap-5 md:grid-cols-3">
        {tools.map((t) => <Link key={t.href} href={t.href} className="panel !p-7 hover:shadow-lg"><h2 className="text-xl font-semibold">{t.label}</h2><p className="mt-2 text-black/65">{t.note}</p></Link>)}
      </div></section>
      <Cta title="Each tool handles one step." text="MeetingMint connects them." />
    </>
  );
}
