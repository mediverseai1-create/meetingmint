import { notFound } from "next/navigation";
import { posts } from "@/content/posts";
import { Cta } from "@/components/blocks";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props) { const { slug } = await params; return { title: posts.find((p) => p.slug === slug)?.title }; }
export default async function Post({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <>
      <section className="green py-20"><div className="wrap max-w-[820px]"><p className="eyebrow text-teal">{post.category}</p><h1 className="h2 mt-3">{post.title}</h1><p className="mt-4 text-lg text-white/80">{post.summary}</p></div></section>
      <article className="py-16"><div className="wrap max-w-[820px]">{post.body.map(([h, t]) => <div key={h} className="mb-9"><h2 className="text-2xl font-semibold">{h}</h2><p className="mt-3 text-lg leading-relaxed text-black/70">{t}</p></div>)}</div></article>
      <Cta title="Try it on your own list." text="1,000 free credits." />
    </>
  );
}
