import Link from "next/link";
import { posts } from "@/content/posts";
import { Cta } from "@/components/blocks";
export const metadata = { title: "Blog" };
export default function Blog() {
  return (
    <>
      <section className="green py-20 text-center"><div className="wrap"><h1 className="h1">Blog</h1><p className="mt-4 text-white/80">Practical notes on prospecting.</p></div></section>
      <section className="py-20"><div className="wrap grid gap-5 md:grid-cols-3">
        {posts.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="panel !p-7 hover:shadow-lg"><p className="eyebrow text-sea">{p.category}</p><h2 className="mt-3 text-xl font-semibold">{p.title}</h2><p className="mt-3 text-black/65">{p.summary}</p></Link>)}
      </div></section>
      <Cta title="Put the playbook to work." text="Free to start." />
    </>
  );
}
