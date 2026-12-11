"use client";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { platform, byRole, byUseCase, tools, type NavItem } from "@/content/nav";

function Items({ items, close }: { items: NavItem[]; close: () => void }) {
  return items.map((i) => (
    <Link key={i.href} href={i.href} onClick={close} className="block rounded-lg p-3 hover:bg-black/5">
      <span className="block text-base font-medium text-ink">{i.label}</span>
      <span className="mt-1 block text-sm leading-snug text-black/55">{i.note}</span>
    </Link>
  ));
}

const menus = ["Platform", "Solutions", "Free Tools"] as const;

export function Header() {
  const [bar, setBar] = useState(true);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const close = () => { setOpen(null); setMobile(false); };

  const panel = (m: string) =>
    m === "Solutions" ? (
      <div className="grid gap-x-4 sm:grid-cols-2">
        <div><p className="eyebrow px-3 pt-2 text-black/50">By role</p><Items items={byRole} close={close} /></div>
        <div><p className="eyebrow px-3 pt-2 text-black/50">By use case</p><Items items={byUseCase} close={close} /></div>
        <Link href="/use-cases" onClick={close} className="p-3 text-sm font-medium text-sea">See all use cases →</Link>
      </div>
    ) : (
      <div className="grid gap-x-4 sm:grid-cols-2"><Items items={m === "Platform" ? platform : tools} close={close} /></div>
    );

  return (
    <>
      {bar && (
        <div className="relative bg-mint px-10 py-2 text-center text-sm text-forest">
          Work a focused call list with notes beside every name.{" "}
          <Link href="/dialer" className="font-semibold underline">See how →</Link>
          <button aria-label="Dismiss announcement" onClick={() => setBar(false)} className="absolute right-4 top-1.5 text-lg">×</button>
        </div>
      )}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-forest font-ui text-white" onMouseLeave={() => setOpen(null)}
        onKeyDown={(e) => e.key === "Escape" && close()}>
        <div className="flex h-[68px] items-center justify-between px-4 lg:px-6">
          <Link href="/" onClick={close} aria-label="MeetingMint home"><Logo /></Link>
          <nav aria-label="Primary" className="hidden items-center gap-10 font-medium lg:flex">
            {menus.map((m) => (
              <div key={m} className="relative" onMouseEnter={() => setOpen(m)}>
                <button aria-expanded={open === m} onClick={() => setOpen(open === m ? null : m)} className="flex items-center gap-1.5 py-5">
                  {m} <span className={`text-xs transition ${open === m ? "rotate-180" : ""}`}>⌄</span>
                </button>
                {open === m && (
                  <div className="absolute left-1/2 top-full w-[480px] -translate-x-1/2 rounded-2xl bg-white p-2 shadow-2xl">{panel(m)}</div>
                )}
              </div>
            ))}
            <Link href="/pricing" onMouseEnter={() => setOpen(null)}>Pricing</Link>
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/login" className="px-3 font-medium">Log in</Link>
            <Link href="/demo" className="btn btn-sm btn-outline">Book a demo</Link>
            <Link href="/signup" className="btn btn-sm btn-lime">Start free</Link>
          </div>
          <button className="lg:hidden" aria-label="Menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>
            <span className="text-2xl">{mobile ? "×" : "☰"}</span>
          </button>
        </div>
        {mobile && (
          <div className="max-h-[calc(100vh-68px)] overflow-y-auto bg-white p-4 text-ink lg:hidden">
            {menus.map((m) => (
              <details key={m} className="border-b border-black/10 py-3">
                <summary className="font-semibold">{m}</summary>
                {panel(m)}
              </details>
            ))}
            <Link href="/pricing" onClick={close} className="block border-b border-black/10 py-3 font-semibold">Pricing</Link>
            <div className="mt-4 grid gap-2">
              <Link href="/login" onClick={close} className="btn btn-ghost">Log in</Link>
              <Link href="/demo" onClick={close} className="btn btn-dark">Book a demo</Link>
              <Link href="/signup" onClick={close} className="btn btn-lime">Start free</Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
