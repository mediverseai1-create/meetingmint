import Link from "next/link";
import { Logo } from "./Logo";
import { footer } from "@/content/nav";

export function Footer() {
  return (
    <footer className="green border-t border-white/10 pb-28 pt-16 font-ui">
      <div className="wrap">
        <Logo />
        <p className="mt-3 text-sm text-white/70">From the right list to a booked meeting.</p>
        <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-5">
          {footer.map((c) => (
            <div key={c.title}>
              <p className="text-sm font-semibold">{c.title}</p>
              <ul className="mt-4 space-y-3 text-sm text-white/65">
                {c.links.map((l) => <li key={l.href + l.label}><Link className="hover:text-white" href={l.href}>{l.label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/55">
          <p>© {new Date().getFullYear()} MeetingMint. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms of Service</Link>
            <Link href="/do-not-sell">Do Not Sell or Share My Information</Link><Link href="/cookie-preferences">Cookie Preferences</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
