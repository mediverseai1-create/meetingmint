import Link from "next/link";
import { posts } from "@/content/posts";
export const metadata = { title: "Resources" };
export default function Resources() {
  const items = [{ href: "/resources/prompt-library", t: "AI Prompt Library", d: "Copy-ready prompts for outreach." }, { href: "/tools", t: "Free Tools", d: "Checkers and planners." }, ...posts.map((p) => ({ href: `/blog/${p.slug}`, t: p.title, d: p.summary }))];
  return (
    <>
      <section className="green py-20 text-center"><div className="wrap"><h1 className="h1">Get better at prospecting.</h1></div></section>
      <section className="py-20"><div className="wrap grid gap-5 md:grid-cols-3">{items.map((i) => <Link key={i.href} href={i.href} className="panel !p-7 hover:shadow-lg"><h2 className="text-xl font-semibold">{i.t}</h2><p className="mt-3 text-black/65">{i.d}</p></Link>)}</div></section>
    </>
  );
}
