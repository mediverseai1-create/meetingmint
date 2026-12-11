import { ArticleView } from "@/components/Library";
import { collections } from "@/content/library";

export const dynamicParams = false;
export const generateStaticParams = () => collections["playbook"].items.map((i) => ({ slug: i.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: collections["playbook"].items.find((i) => i.slug === slug)?.title };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { return <ArticleView name="playbook" slug={(await params).slug} />; }
