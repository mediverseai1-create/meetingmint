import { requireWorkspace } from "@/lib/session";
import { paymentLinks } from "@/lib/payments";
import { plans } from "@/content/plans";

export default async function Billing() {
  const { workspace } = await requireWorkspace();
  const links = paymentLinks();
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className="text-3xl font-semibold">Billing</h1>
      <div className="panel"><p>Current plan: <b className="capitalize">{workspace.plan}</b></p><p>Credits remaining: <b>{workspace.credits.toLocaleString("en-US")}</b></p></div>
      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((p) => (
          <div key={p.id} className="panel"><h2 className="font-semibold">{p.name}</h2><p className="text-2xl">${p.monthly}<span className="text-sm text-black/45">/mo</span></p><p className="text-sm text-black/55">{p.credits.toLocaleString("en-US")} credits</p>
            {p.id === workspace.plan ? <p className="mt-3 text-sm text-sea">Your plan</p> : p.id !== "free" && (links[`${p.id}_monthly`] ? <a className="btn btn-sm btn-dark mt-3" href={links[`${p.id}_monthly`]} target="_blank" rel="noreferrer">Upgrade</a> : <p className="mt-3 text-sm text-black/45">Checkout not available yet</p>)}
          </div>
        ))}
      </div>
      <p className="text-sm text-black/55">Paid plans switch on after we confirm your payment. Returning from checkout does not activate a plan by itself.</p>
    </div>
  );
}
