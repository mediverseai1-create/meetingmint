import { Hero, Faq, Cta } from "./blocks";
import { AppMock, BuyersMock, ResearchMock, CallMock } from "./mocks";
import type { Page } from "@/content/pages";

const mocks = { app: AppMock, buyers: BuyersMock, research: ResearchMock, call: CallMock };

export function PageView({ page }: { page: Page }) {
  const HeroMock = page.mock ? mocks[page.mock] : null;
  return (
    <>
      <Hero eyebrow={page.eyebrow} title={page.h1} text={page.intro}>
        {HeroMock && (page.mock === "app" ? <HeroMock /> : <div className="mx-auto max-w-2xl"><HeroMock /></div>)}
      </Hero>
      {page.pains && (
        <section className="py-20 md:py-28"><div className="wrap">
          <h2 className="h2 text-center">{page.pains.title}</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {page.pains.items.map(([t, d], i) => (
              <div key={t} className="panel !p-7"><p className="eyebrow text-sea">0{i + 1}</p><h3 className="mt-3 text-xl font-semibold">{t}</h3><p className="mt-3 text-black/65">{d}</p></div>
            ))}
          </div>
        </div></section>
      )}
      {page.sections.map((s, i) => {
        const M = s.mock ? mocks[s.mock] : null;
        return (
          <section key={s.title} className={`py-20 ${i % 2 === 0 ? "bg-[#f3f8f5]" : ""}`}>
            <div className={`wrap grid items-center gap-12 ${M ? "lg:grid-cols-2" : "max-w-[920px]"}`}>
              <div className={M && i % 2 ? "lg:order-2" : ""}>
                <h2 className="h2">{s.title}</h2>
                <p className="mt-5 text-lg text-black/65">{s.text}</p>
                <ul className="mt-6 space-y-3">{s.points.map((p) => <li key={p} className="flex gap-3"><span className="text-teal">✓</span>{p}</li>)}</ul>
              </div>
              {M && <M />}
            </div>
          </section>
        );
      })}
      {page.table && (
        <section className="py-20"><div className="wrap max-w-[920px]">
          <h2 className="h2 mb-8">{page.table.title}</h2>
          <div className="overflow-x-auto"><table className="w-full min-w-[560px] text-left">
            <thead><tr className="border-b-2 border-forest">{page.table.head.map((h) => <th key={h} className="py-3 pr-4">{h}</th>)}</tr></thead>
            <tbody>{page.table.rows.map((r) => <tr key={r[0]} className="border-b border-black/10">{r.map((c, i) => <td key={i} className={`py-3 pr-4 ${i ? "text-black/65" : "font-medium"}`}>{c}</td>)}</tr>)}</tbody>
          </table></div>
        </div></section>
      )}
      {page.faqs.length > 0 && <Faq title="Common questions" items={page.faqs} />}
      <Cta title={page.cta[0]} text={page.cta[1]} />
    </>
  );
}
