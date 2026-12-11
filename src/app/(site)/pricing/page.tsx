import Link from "next/link";
import { connection } from "next/server";
import { Faq, Cta } from "@/components/blocks";
import { paymentLinks } from "@/lib/payments";
import { PlanGrid } from "./PlanGrid";

export const metadata = { title: "Pricing" };

export default async function Pricing() {
  await connection(); // read payment links at request time
  return (
    <>
      <section className="green py-20 text-center md:py-24">
        <div className="wrap">
          <h1 className="h1">Plans that grow<br />with your pipeline</h1>
          <p className="mx-auto mb-10 mt-6 max-w-xl text-white/80">Begin free without a card. Upgrade once it has earned its place.</p>
          <div className="text-left">
            <PlanGrid links={paymentLinks()} />
            <div className="mt-5 grid gap-6 rounded-2xl bg-white p-6 text-ink md:grid-cols-[1fr_2fr]">
              <div><p className="text-black/60">Enterprise</p><p className="mt-3 text-4xl font-semibold">Custom</p><p className="mt-3">For larger teams with their own rollout needs.</p>
                <Link href="/demo" className="btn btn-sm btn-ghost mt-5">Book a demo →</Link></div>
              <ul className="grid content-center gap-4 text-sm sm:grid-cols-2">
                {["Everything in Team", "Volume credit pricing", "Guided onboarding", "Custom data imports", "Named contact", "Security review support"].map((x) => <li key={x}>✧ {x}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="wrap">
          <h2 className="h2 text-center">Every plan includes a CRM</h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-black/65">There is nothing extra to license. Your contacts and accounts sit beside the research, drafts and tasks that work them.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="panel"><h3 className="text-xl font-semibold">Use ours</h3><p className="mt-2 text-black/65">Add people one at a time or import a list. It is included on every plan, Free too.</p></div>
            <div className="panel"><h3 className="text-xl font-semibold">Keep your own in step</h3><p className="mt-2 text-black/65">Move data both ways with CSV import and export. Direct CRM sync is planned.</p></div>
          </div>
        </div>
      </section>
      <section className="green py-20">
        <div className="wrap">
          <h2 className="h2">How credits work</h2>
          <Link href="/credits-calculator" className="mt-3 inline-block text-lime underline">Estimate your credits →</Link>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[["What uses credits", "AI actions: drafting your customer profile (20), a research brief (10), an email or call script (5)."],
              ["What is free", "The CRM, tasks, call logging, imports and exports. A failed AI request is refunded."],
              ["What you start with", "Free includes 1,000 credits once. Paid plans add 3,000, 6,000 or 15,000 credits for each month you pay."]].map(([t, d]) => (
              <div key={t} className="rounded-2xl bg-white/10 p-6"><h3 className="text-xl font-semibold">{t}</h3><p className="mt-3 text-white/75">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <Faq title="Frequently asked questions" items={[
        ["What does MeetingMint cost?", "Free is $0. Starter is $47 a month, Pro is $57 and Team is $97 for up to three seats. Enterprise is priced to your team."],
        ["Do I need a card to start?", "No. Create an account and use your free credits."],
        ["How do paid plans activate?", "After you pay through the checkout link, we confirm the payment and switch your workspace to the plan. Returning from checkout alone does not activate it."],
        ["What happens when credits run out?", "AI actions pause until you upgrade or your next cycle. Your data and CRM keep working."],
        ["Can AI-written email hurt my domain?", "Sending high volumes of repetitive mail can. Review drafts, keep volumes modest and use our spam checker."],
        ["Can I cancel?", "Yes. Cancel through your billing provider and your plan runs to the end of the paid period."],
        ["Is checkout live?", "The links are in Stripe test mode for now, so no real charge is made."],
      ]} />
      <Cta title="Start with the free plan." text="No card, no setup project." />
    </>
  );
}
