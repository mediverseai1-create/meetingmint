import { z } from "zod";
import { admin, configured, db } from "@/lib/supabase/server";
import { creditCosts } from "@/content/plans";
import { generate } from "@/lib/ai";

const input = z.object({ task: z.enum(["profile", "research", "email", "script"]), personId: z.uuid().optional(), notes: z.string().max(4000).default("") });
const err = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  if (!configured() || !process.env.GEMINI_API_KEY || !process.env.SUPABASE_SERVICE_ROLE_KEY) return err("AI is not configured on this server yet.", 503);
  const supabase = await db();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return err("Please log in.", 401);
  const parsed = input.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return err("Invalid request.", 400);
  const { task, personId, notes } = parsed.data;

  const { data: ws } = await supabase.from("workspaces").select("*").single();
  if (!ws) return err("Workspace not found.", 404);
  let person = null;
  if (personId) {
    person = (await supabase.from("people").select("name,title,company,notes").eq("id", personId).single()).data;
    if (!person) return err("Contact not found.", 404);
  } else if (task !== "profile") return err("Choose a contact first.", 400);

  const cost = creditCosts[task], service = admin();
  const { data: paid, error: spendError } = await service.rpc("spend_credits", { ws: ws.id, amount: cost });
  if (spendError) return err("Could not check your credits.", 500);
  if (!paid) return err("Not enough credits. Upgrade on the Billing page.", 402);

  try {
    const content = await generate(task, { seller: { website: ws.website, pitch: ws.pitch, profile: ws.icp }, person, extraNotes: notes });
    if (task === "profile") {
      const { error } = await service.from("workspaces").update({ icp: content }).eq("id", ws.id);
      if (error) throw error;
    }
    const { error } = await service.from("drafts").insert({ workspace_id: ws.id, person_id: personId ?? null, kind: task, content, credits: cost });
    if (error) throw error;
    return Response.json({ content });
  } catch (e) {
    console.error("AI request failed", e);
    await service.rpc("spend_credits", { ws: ws.id, amount: -cost });
    return err("The AI service is busy or unavailable. Your credits were returned. Please try again in a minute.", 502);
  }
}
