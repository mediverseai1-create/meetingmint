import Link from "next/link";

export function Faq({ items, title }: { items: [string, string][]; title: string }) {
  return (
    <section className="py-20 md:py-28">
      <div className="wrap max-w-[920px]">
        <h2 className="h2 mb-10">{title}</h2>
        {items.map(([q, a]) => (
          <details key={q} className="group border-b border-black/10">
            <summary className="flex cursor-pointer list-none justify-between gap-6 py-6 text-lg font-medium">
              {q}<span className="transition group-open:rotate-45">+</span>
            </summary>
            <p className="pb-6 pr-10 leading-relaxed text-black/65">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Cta({ title, text }: { title: string; text: string }) {
  return (
    <section className="green py-20 text-center">
      <div className="wrap">
        <h2 className="h2 mx-auto max-w-3xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/75">{text}</p>
        <Link href="/signup" className="btn btn-lime mt-8">Start free</Link>
      </div>
    </section>
  );
}

export function Hero({ eyebrow, title, em, text, children }: { eyebrow: string; title: React.ReactNode; em?: string; text: string; children?: React.ReactNode }) {
  return (
    <section className="green overflow-hidden pt-20 text-center md:pt-24">
      <div className="wrap">
        <p className="mb-5 text-lg text-teal">{eyebrow}</p>
        <h1 className="h1 mx-auto max-w-4xl">{title} {em && <em className="font-semibold">{em}</em>}</h1>
        <p className="mx-auto mt-7 max-w-[820px] text-lg leading-relaxed text-white/90 md:text-[22px]">{text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/signup" className="btn btn-lime">Start free</Link>
          <Link href="/demo" className="btn btn-outline">Book a demo</Link>
        </div>
        <div className="pb-20 pt-16 text-left">{children}</div>
      </div>
    </section>
  );
}
