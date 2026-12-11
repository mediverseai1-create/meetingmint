import Link from "next/link";
import { Hero, Faq, Cta } from "@/components/blocks";
import { AppMock, BuyersMock, ResearchMock, CallMock } from "@/components/mocks";

const steps = [
  { tag: "01 · Define your buyers", title: "Aim at the people who actually buy.", Mock: BuyersMock, paras: [
    "Share your website and MeetingMint drafts an ideal customer profile: the industries, company sizes and job titles worth your time. Adjust it in plain English until it matches how you really sell.",
    "Already have target accounts or a spreadsheet of names? Import it, and keep your research and outreach attached to each person."] },
  { tag: "02 · Make it personal", title: "Show up with a reason. Say it well.", Mock: ResearchMock, paras: [
    "Add what you know about an account and MeetingMint turns it into a short brief, an angle, and an email written around your offer and your tone.",
    "You review every word before it leaves. Nothing is sent on your behalf without you."] },
  { tag: "03 · Email and call", title: "Your list is ready. Go talk to people.", Mock: CallMock, paras: [
    "Open drafts in your own mail client and work a call queue with the script, notes and past activity beside each name.",
    "Log the outcome in one click and the next follow-up lands on your task list."], cta: true },
];

const audiences: [string, string][] = [
  ["For founders and first sales hires", "You are the whole sales team. Get from a blank page to a working list, a clear pitch and a daily follow-up habit without hiring an operations person first."],
  ["For growing sales teams", "Give every rep the same starting point: one clear profile and pitch to draft from. Shared team workspaces are in development."],
  ["For enterprise sales teams", "Work named accounts with several contacts each, keep research in one record, and see which accounts are moving. Talk to us about volume and rollout."],
];

const faqs: [string, string][] = [
  ["How does MeetingMint learn my ideal customer?", "You give it your website address and a few notes. It drafts a profile covering industries, company size, roles and pain points, and you edit it until it is right."],
  ["Will it work with the tools I already use?", "You can import and export CSV files and open drafts in any email client. Direct CRM and inbox connections are on the roadmap and are not live yet."],
  ["What can I get done in the first ten minutes?", "Create an account, describe who you sell to, add a handful of contacts and generate your first research brief and email."],
  ["Can I bring accounts I already have?", "Yes. Upload a CSV with names, titles, companies and contact details, then filter and work the list from there."],
  ["Does MeetingMint supply contact details?", "Not yet. It keeps and organises the details you import. A third-party data provider has to be connected before it can look up new emails or phone numbers."],
  ["Can I make calls from MeetingMint?", "The call queue shows your script and notes and hands the number to your phone or softphone. It does not place calls itself."],
  ["Can I edit the emails and scripts?", "Always. Drafts are a starting point you can rewrite, regenerate or discard."],
  ["Why not just use a contact database and a chat assistant?", "You can, but you will be copying context between them all day. MeetingMint keeps your profile, contacts, research, drafts and tasks in one record."],
  ["Is it for individuals or teams?", "Both. It works for individuals today. Shared team workspaces are still being built."],
];

export default function Home() {
  return (
    <>
      <Hero eyebrow="AI prospecting workspace for sellers and sales teams" title={<>The shortest route from<br />target list to</>} em="meetings."
        text="MeetingMint helps you decide who to reach, organise your contacts, and research why now, with emails and call scripts ready for you to check and send.">
        <AppMock />
      </Hero>

      <section className="pb-20 pt-24 md:pb-28">
        <div className="wrap">
          <h2 className="h2 text-center">You have a number to hit.<br />Let&apos;s get you in front of buyers.</h2>
          <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-sea">MeetingMint organises who to contact and prepares emails and call scripts from your pitch. Change the targeting or the wording whenever you like, then reach out.</p>
          <div className="mt-16 space-y-8">
            {steps.map(({ tag, title, paras, Mock, cta }, i) => (
              <article key={tag} className="green sticky grid items-center gap-10 rounded-3xl border border-white/10 p-7 shadow-[0_-12px_40px_rgba(0,0,0,.18)] md:p-12 lg:min-h-[440px] lg:grid-cols-2"
                style={{ top: 84 + i * 28 }}>
                <div>
                  <p className="eyebrow text-white/55">{tag}</p>
                  <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-[40px]">{title}</h3>
                  {paras.map((p) => <p key={p} className="mt-4 leading-relaxed text-white/80">{p}</p>)}
                  {cta && <div className="mt-7 flex flex-wrap gap-3"><Link href="/signup" className="btn btn-lime">Start free</Link><Link href="/demo" className="btn btn-outline">Book a demo</Link></div>}
                </div>
                <Mock />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="green py-20 md:py-28">
        <div className="wrap">
          <h2 className="h2 text-center">From your first ten customers<br />to your next thousand.</h2>
          <p className="mx-auto mt-5 max-w-xl text-center text-white/75">Selling solo or leading a team, the point is the same: more time with buyers and less time shuffling tabs.</p>
          <div className="mt-14 border-t border-white/15">
            {audiences.map(([t, d]) => (
              <details key={t} className="group border-b border-white/15">
                <summary className="flex cursor-pointer list-none items-center gap-5 py-8">
                  <span className="grid size-10 place-items-center rounded-lg bg-white/10 font-bold text-teal">m</span>
                  <span className="flex-1 text-2xl font-semibold md:text-3xl">{t}</span>
                  <span className="grid size-10 place-items-center rounded-full border border-white/30 text-xl transition group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-3xl pb-8 pl-[60px] text-lg text-white/75">{d}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Faq title="Good to know first." items={faqs} />
      <Cta title="Your next focused prospect list is a few minutes away." text="Describe your buyer. Add your contacts. Start the conversations." />
    </>
  );
}
