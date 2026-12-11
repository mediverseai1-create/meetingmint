"use client";
import Link from "next/link";
import { useState } from "react";

// Keyword search over fixed answers. Deliberately not a chatbot.
const answers = [
  { q: "What does it cost?", k: "price pricing cost plan pro team free", a: "Free to start. Starter is $47 a month, Pro $57 and Team $97 for up to three seats.", href: "/pricing" },
  { q: "How do credits work?", k: "credit credits usage", a: "AI actions use credits: profile 20, research 10, email or script 5. The CRM is free.", href: "/credits-calculator" },
  { q: "How does MeetingMint work?", k: "how work profile research draft", a: "Describe your buyer, add contacts, generate briefs and drafts, then follow up from one queue.", href: "/platform/prospecting" },
  { q: "Does it dial for me?", k: "call dialer dial phone", a: "No. It gives you a call queue with notes and scripts; you dial with your own phone.", href: "/dialer" },
  { q: "What integrates today?", k: "integrate crm salesforce hubspot gmail outlook csv import", a: "CSV import and export, mail-app links and tap-to-call. Direct sync is planned.", href: "/integrations" },
];

export function AskBar() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const words = q.toLowerCase().split(/\W+/).filter((w) => w.length > 2);
  const found = words.length ? answers.filter((x) => words.some((w) => `${x.k} ${x.q}`.toLowerCase().includes(w))) : answers;
  return (
    <div className="fixed inset-x-4 bottom-4 z-30 mx-auto max-w-[540px] font-ui print:hidden" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      {open && (
        <div className="mb-2 max-h-[55vh] overflow-y-auto rounded-2xl border border-white/10 bg-night p-4 text-sm text-white shadow-2xl">
          {found.map((x) => <div key={x.q} className="mb-3"><p className="font-semibold">{x.q}</p><p className="text-white/70">{x.a}</p><Link href={x.href} onClick={() => setOpen(false)} className="text-lime">Read more →</Link></div>)}
          {!found.length && <p>No quick answer. <Link href="/demo" className="text-lime">Ask us directly →</Link></p>}
          <button onClick={() => setOpen(false)} className="text-white/50">Close</button>
        </div>
      )}
      <input value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} aria-label="Ask a question"
        placeholder="Ask about pricing, credits, or how MeetingMint works" className="w-full rounded-full border border-white/10 bg-night px-6 py-3.5 text-sm text-white shadow-2xl outline-none focus:border-teal" />
    </div>
  );
}
