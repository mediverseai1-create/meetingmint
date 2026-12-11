import Link from "next/link";
import { plans } from "@/content/plans";

export function PlanGrid({ links }: { links: Record<string, string | undefined> }) {
  return (
    <div className="grid gap-5 text-ink sm:grid-cols-2 lg:grid-cols-4">
      {plans.map((p) => {
        const link = links[p.id];
        const hot = p.id === "pro";
        return (
          <div key={p.id} className="flex flex-col rounded-2xl bg-white p-6">
            <p className="text-lg text-black/60">{p.name}</p>
            <p className="mt-4 text-4xl font-semibold">${p.price}{p.price > 0 && <span className="text-sm font-normal text-black/50"> /mo</span>}</p>
            <p className="mt-4 min-h-12">{p.blurb}</p>
            <ul className="mt-4 flex-1 space-y-3 border-t border-black/10 pt-5 text-sm">{p.features.map((f) => <li key={f}>✧ {f}</li>)}</ul>
            {p.id !== "free" && link
              ? <a href={link} target="_blank" rel="noreferrer" className={`btn mt-7 ${hot ? "bg-sea text-white" : "btn-ghost"}`}>Choose {p.name} →</a>
              : <Link href="/signup" className={`btn mt-7 ${hot ? "bg-sea text-white" : "btn-ghost"}`}>Start free →</Link>}
          </div>
        );
      })}
    </div>
  );
}
