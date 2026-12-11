import Link from "next/link";
import { notFound } from "next/navigation";
import { toolSlugs, type ToolSlug } from "@/lib/tools";
import { toolInfo } from "@/content/tools";
import { Faq, Cta } from "@/components/blocks";
import { ToolUI } from "./ToolUI";

type Props = { params: Promise<{ tool: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => toolSlugs.map((tool) => ({ tool }));
export async function generateMetadata({ params }: Props) {
  return { title: toolInfo[(await params).tool as ToolSlug]?.title };
}

export default async function Tool({ params }: Props) {
  const slug = (await params).tool as ToolSlug;
  const info = toolInfo[slug];
  if (!info) notFound();
  return (
    <>
      <section className="green py-20 text-center"><div className="wrap">
        <h1 className="h1">{info.title}</h1><p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">{info.intro}</p>
        <div className="panel mx-auto mt-10 max-w-2xl text-left text-ink"><ToolUI slug={slug} /></div>
      </div></section>
      <section className="py-20"><div className="wrap max-w-[920px]">
        {info.guide.map(([t, d]) => <div key={t} className="mb-10"><h2 className="text-3xl font-semibold">{t}</h2><p className="mt-3 text-lg text-black/65">{d}</p></div>)}
        <h2 className="text-2xl font-semibold">More free tools</h2>
        <div className="mt-4 flex flex-wrap gap-3">{toolSlugs.filter((s) => s !== slug).map((s) => <Link key={s} href={`/tools/${s}`} className="btn btn-sm btn-ghost">{toolInfo[s].title}</Link>)}</div>
      </div></section>
      <Faq title="Questions" items={info.faqs} />
      <Cta title="One step fixed. Now run the whole workflow." text="Targets, research, drafts and follow-up in one place." />
    </>
  );
}
