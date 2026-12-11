import { redirect } from "next/navigation";
import { z } from "zod";
import { admin, configured } from "@/lib/supabase/server";
import { Faq } from "@/components/blocks";

export const metadata = { title: "Book a Demo" };

async function request(form: FormData) {
  "use server";
  const p = z.object({ name: z.string().trim().min(1).max(200), email: z.email(), message: z.string().max(2000), company_url: z.literal("") }).safeParse(Object.fromEntries(form));
  if (!p.success) redirect("/demo?status=invalid");
  if (!configured() || !process.env.SUPABASE_SERVICE_ROLE_KEY) redirect("/demo?status=unavailable");
  const { name, email, message } = p.data;
  const { error } = await admin().from("demo_requests").insert({ name, email, message });
  redirect(`/demo?status=${error ? "unavailable" : "sent"}`);
}

const notes: Record<string, string> = { sent: "Thanks. Your request is in.", invalid: "Please enter your name and a valid email.", unavailable: "We could not save your request. Please try again later." };

export default async function Demo({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status = "" } = await searchParams;
  return (
    <>
      <section className="green py-20"><div className="wrap grid gap-12 lg:grid-cols-2">
        <div><h1 className="h1">See your first outreach take shape.</h1><p className="mt-6 text-lg text-white/80">Tell us who you sell to and we will walk through profile, list, research and draft with you.</p></div>
        <form action={request} className="panel space-y-4 text-ink">
          {notes[status] && <p role="status" className="rounded-lg bg-mint/60 p-3 text-sm">{notes[status]}</p>}
          <input name="name" required className="field" placeholder="Your name" aria-label="Name" />
          <input name="email" type="email" required className="field" placeholder="Work email" aria-label="Email" />
          <textarea name="message" rows={4} className="field" placeholder="What are you selling?" aria-label="Message" />
          <input name="company_url" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <button className="btn btn-dark w-full">Request a demo</button>
        </form>
      </div></section>
      <Faq title="Frequently asked questions" items={[["How long is a demo?", "About 30 minutes."], ["Do I need to prepare?", "Bring your website and a few target companies."], ["Can I just try it?", "Yes. The free plan needs no card."]]} />
    </>
  );
}
