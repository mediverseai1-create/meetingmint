"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { creditCosts, type AiTask } from "@/content/plans";

export function Result({ content }: { content: Record<string, unknown> }) {
  return (
    <dl className="space-y-3 text-sm">
      {Object.entries(content).map(([k, v]) => (
        <div key={k}><dt className="eyebrow text-black/45">{k}</dt>
          <dd className="mt-1 whitespace-pre-wrap">{Array.isArray(v) ? <ul className="list-disc pl-5">{v.map((x, i) => <li key={i}>{String(x)}</li>)}</ul> : String(v)}</dd></div>
      ))}
    </dl>
  );
}

export function Generator({ tasks, people }: { tasks: AiTask[]; people?: { id: string; name: string; company: string }[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [out, setOut] = useState<Record<string, unknown> | null>(null);

  async function run(form: FormData) {
    setBusy(true); setError(""); setOut(null);
    try {
      const res = await fetch("/api/ai", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ task: form.get("task"), personId: form.get("personId") || undefined, notes: form.get("notes") }) });
      const body = await res.json();
      if (!res.ok) setError(body.error);
      else { setOut(body.content); router.refresh(); }
    } catch { setError("Could not reach the server."); }
    setBusy(false);
  }

  return (
    <div className="space-y-4">
      <form onSubmit={(e) => { e.preventDefault(); run(new FormData(e.currentTarget)); }} className="panel space-y-3">
        <select name="task" className="field" aria-label="Task">{tasks.map((t) => <option key={t} value={t}>{t} ({creditCosts[t]} credits)</option>)}</select>
        {people && <select name="personId" className="field" required aria-label="Contact"><option value="">Choose a contact</option>{people.map((p) => <option key={p.id} value={p.id}>{p.name} {p.company && `· ${p.company}`}</option>)}</select>}
        <textarea name="notes" className="field" rows={4} maxLength={4000} placeholder="Anything it should know? Recent news, your goal, tone…" aria-label="Notes" />
        <button disabled={busy} className="btn btn-sm btn-dark">{busy ? "Working…" : "Generate"}</button>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      </form>
      {out && <div className="panel"><Result content={out} />{typeof out.subject === "string" && <a className="btn btn-sm btn-dark mr-2 mt-4" href={`mailto:?subject=${encodeURIComponent(out.subject)}&body=${encodeURIComponent(String(out.body ?? ""))}`}>Open in mail app</a>}<button className="btn btn-sm btn-ghost mt-4" onClick={() => navigator.clipboard.writeText(Object.values(out).flat().join("\n\n"))}>Copy</button></div>}
    </div>
  );
}
