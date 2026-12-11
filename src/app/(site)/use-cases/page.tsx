import Link from "next/link";
import { pages, useCaseSlugs } from "@/content/pages";
import { Cta } from "@/components/blocks";

export const metadata = { title: "Use Cases" };

export default function UseCases() {
  return (
    <>
      <section className="green py-24 text-center"><div className="wrap"><h1 className="h1">One workspace for each stage of your pipeline</h1></div></section>
      <section className="py-20"><div className="wrap grid gap-5 md:grid-cols-3">
        {useCaseSlugs.map((s) => (
          <Link key={s} href={`/${s}`} className="panel !p-7 hover:shadow-lg">
            <h2 className="text-2xl font-semibold">{pages[s].title}</h2><p className="mt-3 text-black/65">{pages[s].intro}</p><p className="mt-5 font-semibold text-sea">Explore →</p>
          </Link>
        ))}
      </div></section>
      <Cta title="Pick one and start." text="The free plan covers all of them." />
    </>
  );
}
