import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "./blocks";
import { collections } from "@/content/library";

export function Index({ name }: { name: string }) {
  const c = collections[name];
  return (
    <>
      <section className="green py-20 text-center"><div className="wrap"><p className="mb-4 text-teal">{c.eyebrow}</p><h1 className="h1">{c.title}</h1><p className="mx-auto mt-5 max-w-2xl text-white/80">{c.intro}</p></div></section>
      <section className="py-20"><div className="wrap grid gap-5 md:grid-cols-3">
        {c.items.map((i) => <Link key={i.slug} href={`/${name}/${i.slug}`} className="panel !p-7 hover:shadow-lg"><h2 className="text-xl font-semibold">{i.title}</h2><p className="mt-3 text-black/65">{i.summary}</p><p className="mt-5 font-semibold text-sea">Read →</p></Link>)}
      </div></section>
      <Cta title="Try it with your own list." text="The free plan includes 1,000 credits." />
    </>
  );
}

export function ArticleView({ name, slug }: { name: string; slug: string }) {
  const c = collections[name], item = c.items.find((i) => i.slug === slug);
  if (!item) notFound();
  return (
    <>
      <section className="green py-20"><div className="wrap max-w-[820px]"><Link href={`/${name}`} className="eyebrow text-teal">{c.eyebrow}</Link><h1 className="h2 mt-3">{item.title}</h1><p className="mt-4 text-lg text-white/80">{item.summary}</p></div></section>
      <article className="py-16"><div className="wrap max-w-[820px]">{item.body.map(([h, t]) => <div key={h} className="mb-9"><h2 className="text-2xl font-semibold">{h}</h2><p className="mt-3 text-lg leading-relaxed text-black/70">{t}</p></div>)}</div></article>
      <Cta title="Put this into practice." text="Start free, no card." />
    </>
  );
}
