"use client";
import Link from "next/link";
import { useState } from "react";
import { plans } from "@/content/plans";

export function PlanGrid({ links }: { links: Record<string, string | undefined> }) {
  const [annual, setAnnual] = useState(true);
  return (
    <>
      <div className="mx-auto mb-10 flex w-fit rounded-lg bg-white p-1 text-sm font-semibold text-ink">
        {[false, true].map((a) => (
          <button key={String(a)} aria-pressed={annual === a} onClick={() => setAnnual(a)} className={`rounded-md px-4 py-2 ${annual === a ? "bg-black/10" : ""}`}>
            {a ? "Annual" : "Monthly"} {a && <span className="ml-1 rounded bg-sea px-1.5 text-white">-17%</span>}
          </button>
        ))}
      </div>
      <div className="grid gap-5 text-ink md:grid-cols-3">
        {plans.map((p) => {
          const link = links[`${p.id}_${annual ? "annual" : "monthly"}`];
          return (
            <div key={p.id} className="flex flex-col rounded-2xl bg-white p-6">
              <p className="text-lg text-black/60">{p.name}</p>
              <p className="mt-4 text-4xl font-semibold">${annual ? p.annual : p.monthly}
                {annual && p.monthly > 0 && <s className="ml-2 text-base font-normal text-black/40">${p.monthly}</s>}
                {p.monthly > 0 && <span className="text-sm font-normal text-black/50"> {p.id === "team" ? "/seat" : ""}/mo</span>}</p>
              <p className="mt-1 h-5 text-sm text-black/45">{annual && p.monthly > 0 ? "Billed annually" : ""}</p>
              <p className="mt-4 min-h-12">{p.blurb}</p>
              <ul className="mt-4 flex-1 space-y-3 border-t border-black/10 pt-5 text-sm">{p.features.map((f) => <li key={f}>✧ {f}</li>)}</ul>
              {p.id !== "free" && link
                ? <a href={link} target="_blank" rel="noreferrer" className={`btn mt-7 ${p.id === "pro" ? "bg-sea text-white" : "btn-ghost"}`}>Choose {p.name} →</a>
                : <Link href="/signup" className={`btn mt-7 ${p.id === "pro" ? "bg-sea text-white" : "btn-ghost"}`}>Start free →</Link>}
            </div>
          );
        })}
      </div>
    </>
  );
}
