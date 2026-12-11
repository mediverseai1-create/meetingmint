// Illustrative product mockups. All names are sample data.
export function AppMock() {
  return (
    <div className="mx-auto max-w-[1120px] overflow-hidden rounded-2xl border border-white/10 bg-night text-sm text-white/85 shadow-2xl"
      role="img" aria-label="Sample MeetingMint workspace showing a chat prompt and today's schedule">
      <div className="grid min-h-[600px] grid-cols-1 md:grid-cols-[210px_1fr] lg:grid-cols-[210px_1fr_250px]">
        <aside className="hidden space-y-1 border-r border-white/10 p-3 md:flex md:flex-col">
          <p className="mb-3 px-2 text-lg font-bold text-teal">mm</p>
          <p className="rounded-lg bg-white/10 px-3 py-2">+ New chat</p>
          {["My Day", "AI Assistant", "People", "Call Queue", "Tasks", "Billing"].map((x) => <p key={x} className="px-3 py-2 text-white/65">{x}</p>)}
          <p className="!mt-auto px-3 text-xs text-white/50">Credit usage 12 / 1,000</p>
          <p className="px-3 py-2">Sample User</p>
        </aside>
        <div className="flex flex-col items-center justify-center p-6 text-center">
          <p className="text-3xl font-semibold text-white">Good morning, how can I help?</p>
          <p className="mt-1 text-white/45">Sample workspace</p>
          <div className="mt-8 w-full max-w-md rounded-xl border border-white/10 p-4 text-left">
            <p className="text-white/50">Getting started</p>
            {["Describe my ideal customer", "Import my first prospect list", "Draft an intro email"].map((x, i) => (
              <p key={x} className="mt-3 flex gap-3"><span className="text-teal">{i === 0 ? "●" : "○"}</span>{x}</p>
            ))}
          </div>
          <div className="mt-4 w-full max-w-md rounded-xl border border-white/15 bg-white/5 p-4 text-left">
            <p>Research my top five accounts and draft an intro for each.</p>
            <p className="mt-6 flex justify-between text-xs text-white/45"><span>MeetingMint AI</span><span className="rounded-md bg-lime px-2 py-1 text-forest">↑</span></p>
          </div>
        </div>
        <aside className="hidden border-l border-white/10 p-4 lg:block">
          <p>My Day ›</p>
          <p className="mt-5 text-white/50">Schedule</p>
          {[["8:30", "Pipeline review"], ["10:00", "Discovery call"], ["14:15", "Follow-ups"]].map(([t, n]) => (
            <div key={t} className="mt-3 border-l-2 border-teal pl-3"><p className="font-semibold">{t}</p><p className="text-white/60">{n}</p></div>
          ))}
          <p className="mt-8 text-white/50">Tasks due</p>
          {["Call Priya", "Reply to Marcus", "Review draft"].map((x) => <p key={x} className="mt-3">☐ {x}</p>)}
        </aside>
      </div>
    </div>
  );
}

const card = "w-full rounded-2xl bg-white p-5 text-sm text-ink shadow-2xl";

export function BuyersMock() {
  return (
    <div className={card}>
      <p className="text-base font-bold">Find your buyers</p>
      <p className="mt-3 flex flex-wrap items-center gap-2 text-black/50">Your website <span className="rounded-md bg-black/5 px-2 py-1 text-ink">yourco.example</span> Target roles <span className="rounded-md bg-black/5 px-2 py-1 text-ink">VP Sales</span></p>
      <table className="mt-4 w-full text-left">
        <thead className="bg-black/5 text-black/50"><tr><th className="p-2 font-normal">Company</th><th className="font-normal">Role</th><th className="font-normal">Fit</th></tr></thead>
        <tbody>
          {[["Northwind", "VP of Sales", "w-5/6"], ["Lumen Labs", "Sales Director", "w-4/6"], ["Harbor & Co", "Head of Sales", "w-3/6"]].map(([c, r, w]) => (
            <tr key={c} className="border-b border-black/5"><td className="p-3 font-semibold">{c}</td><td>{r}</td>
              <td><span className="block h-1.5 w-16 rounded bg-black/10"><span className={`block h-full rounded bg-teal ${w}`} /></span></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ResearchMock() {
  return (
    <div className={card}>
      <p className="flex items-center justify-between rounded-xl border border-black/10 p-3">Research this account and draft an email in my voice.<span className="ml-3 rounded-lg bg-lime px-3 py-1">→</span></p>
      <p className="eyebrow mt-5 text-black/45">Reason to reach out (sample)</p>
      <p className="mt-2 rounded-lg bg-mint/50 p-3">Northwind posted three sales roles this month, which suggests ramp time is on someone&apos;s mind.</p>
      <p className="eyebrow mt-5 text-black/45">Draft</p>
      <p className="mt-2 font-semibold">Subject: ramping your new reps</p>
      <p className="mt-1 leading-relaxed text-black/65">Hi Sarah, hiring three sellers at once usually means someone is building their first week by hand. Worth comparing notes for 15 minutes?</p>
    </div>
  );
}

export function CallMock() {
  return (
    <div className={`${card} grid gap-4 sm:grid-cols-2`}>
      <div>
        <p className="font-bold">Call queue <span className="text-teal">● Today</span></p>
        {[["Sarah Chen", "Next up"], ["Marcus Lee", "Voicemail"], ["Priya Desai", "Done"], ["Daniel Kim", "No answer"]].map(([n, s]) => (
          <p key={n} className="mt-3 flex justify-between border-b border-black/5 pb-2"><span className="font-medium">{n}</span><span className="text-black/45">{s}</span></p>
        ))}
      </div>
      <div className="rounded-xl border border-black/10 p-4">
        <p className="font-semibold">Call script</p>
        <p className="mt-3 leading-relaxed text-black/65">Hi Sarah, this is Jane. I saw your team is hiring and had one question about how new reps learn your pitch.</p>
        <p className="mt-4 rounded-lg bg-forest py-2 text-center font-semibold text-white">Start next call</p>
      </div>
    </div>
  );
}
