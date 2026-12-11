"use client";
import { useState } from "react";
import { creditCosts, plans } from "@/content/plans";

const rows = [["research", "Research briefs per month"], ["email", "Emails drafted per month"], ["script", "Call scripts per month"]] as const;

export function Calc() {
  const [v, setV] = useState({ research: 100, email: 200, script: 50 });
  const total = rows.reduce((s, [k]) => s + v[k] * creditCosts[k], 0);
  const fit = plans.find((p) => p.id !== "free" && total <= p.credits)?.name ?? "Enterprise, or several Team seats";
  return (
    <div className="panel mx-auto max-w-2xl !p-8">
      {rows.map(([k, label]) => (
        <label key={k} className="mb-6 block">
          <span className="flex justify-between font-medium"><span>{label}</span><span>{v[k]}</span></span>
          <input type="range" min={0} max={1000} step={10} value={v[k]} onChange={(e) => setV({ ...v, [k]: +e.target.value })} className="mt-2 w-full accent-[#0b6b4f]" />
        </label>
      ))}
      <p className="border-t border-black/10 pt-5 text-3xl font-semibold" aria-live="polite">{total.toLocaleString("en-US")} credits / month</p>
      <p className="mt-2 text-black/65">Suggested plan: <strong>{fit}</strong></p>
    </div>
  );
}
