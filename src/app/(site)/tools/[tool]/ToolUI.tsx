"use client";
import { useState } from "react";
import { checkPhone, checkSpam, checkSubject, meddpicc, type ToolSlug } from "@/lib/tools";

function Result({ score, notes }: { score: number; notes: string[] }) {
  return (
    <div className="mt-5" aria-live="polite">
      <p className="text-4xl font-semibold">{score}<span className="text-lg text-black/40">/100</span></p>
      <ul className="mt-3 list-disc pl-5 text-black/70">{(notes.length ? notes : ["No obvious problems found."]).map((n) => <li key={n}>{n}</li>)}</ul>
    </div>
  );
}
function Spam() {
  const [t, setT] = useState("");
  return (<><textarea aria-label="Email text" className="field" rows={9} value={t} onChange={(e) => setT(e.target.value)} placeholder="Paste your email here" />{t && <Result {...checkSpam(t)} />}</>);
}
function Subject() {
  const [t, setT] = useState("");
  return (<><input aria-label="Subject line" className="field" value={t} onChange={(e) => setT(e.target.value)} placeholder="Your subject line" />{t && <Result {...checkSubject(t)} />}</>);
}
function Phone() {
  const [t, setT] = useState("");
  const r = checkPhone(t);
  return (
    <>
      <input aria-label="Phone number" className="field" value={t} onChange={(e) => setT(e.target.value)} placeholder="(415) 555-0123" />
      {t && (r.valid
        ? <div className="mt-4" aria-live="polite"><p className="font-semibold text-sea">Format looks valid: {r.e164}</p>
            {r.zone && <p>Local time: {new Date().toLocaleTimeString("en-US", { timeZone: r.zone, hour: "numeric", minute: "2-digit" })} ({r.zone})</p>}</div>
        : <p className="mt-4 font-semibold text-red-700">Not a valid number format.</p>)}
      <p className="mt-3 text-sm text-black/50">This checks format only. It cannot tell whether a line is in service.</p>
    </>
  );
}
function Meddpicc() {
  const [v, setV] = useState<number[]>(meddpicc.map(() => 0));
  const score = Math.round((v.reduce((a, b) => a + b, 0) / (meddpicc.length * 2)) * 100);
  return (
    <>
      {meddpicc.map((m, i) => (
        <label key={m} className="mb-3 flex items-center justify-between gap-4">
          <span>{m}</span>
          <select className="field !w-48" value={v[i]} onChange={(e) => setV(v.map((x, j) => (j === i ? +e.target.value : x)))}>
            <option value={0}>Unknown</option><option value={1}>Partly known</option><option value={2}>Confirmed</option>
          </select>
        </label>
      ))}
      <Result score={score} notes={meddpicc.filter((_, i) => v[i] < 2).map((m) => `Work on: ${m}`)} />
    </>
  );
}
function ActionPlan() {
  const [date, setDate] = useState("");
  const steps: [string, number][] = [["Discovery complete", 42], ["Solution demo", 35], ["Business case agreed", 24], ["Security review", 17], ["Legal and procurement", 8], ["Signature", 0]];
  return (
    <>
      <label className="block font-medium">Target signature date<input type="date" className="field mt-1" value={date} onChange={(e) => setDate(e.target.value)} /></label>
      {date && (
        <table className="mt-5 w-full text-left"><tbody>
          {steps.map(([s, before]) => {
            const d = new Date(`${date}T12:00:00`); d.setDate(d.getDate() - before);
            const late = d < new Date();
            return <tr key={s} className="border-b border-black/10"><td className="py-2">{s}</td><td className={late ? "text-red-700" : ""}>{d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}{late ? " (past)" : ""}</td></tr>;
          })}
        </tbody></table>
      )}
      {date && <button className="btn btn-sm btn-dark mt-4" onClick={() => window.print()}>Print or save as PDF</button>}
    </>
  );
}

const ui = { "spam-checker": Spam, "subject-line-tester": Subject, "phone-number-validator": Phone, "meddpicc-scorecard": Meddpicc, "mutual-action-plan": ActionPlan };
export function ToolUI({ slug }: { slug: ToolSlug }) { const C = ui[slug]; return <C />; }
