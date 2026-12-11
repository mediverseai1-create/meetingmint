import { notFound } from "next/navigation";
import { pages } from "@/content/pages";
import { PageView } from "@/components/PageView";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((k) => ({ slug: k.split("/") }));

export async function generateMetadata({ params }: Props) {
  const p = pages[(await params).slug.join("/")];
  return p ? { title: p.title, description: p.intro } : {};
}

export default async function Page({ params }: Props) {
  const page = pages[(await params).slug.join("/")];
  if (!page) notFound();
  return <PageView page={page} />;
}
