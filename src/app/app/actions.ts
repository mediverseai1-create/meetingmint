"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireWorkspace } from "@/lib/session";
import { parseCsv } from "@/lib/csv";

const s = (max = 200) => z.string().trim().max(max).default("");
const person = z.object({ name: z.string().trim().min(1).max(200), title: s(), company: s(), email: s(), phone: s(40), notes: s(4000) });
const stage = z.enum(["new", "contacted", "replied", "booked", "closed"]);
function fail(path: string, text: string): never { redirect(`${path}?error=${encodeURIComponent(text)}`); }
const check = (error: { message: string } | null) => { if (error) throw new Error(error.message); revalidatePath("/app", "layout"); };

export async function addPerson(form: FormData) {
  const { supabase, workspace } = await requireWorkspace();
  const p = person.safeParse(Object.fromEntries(form));
  if (!p.success) fail("/app/people", "A name is required");
  check((await supabase.from("people").insert({ ...p.data, workspace_id: workspace.id })).error);
}
export async function importPeople(form: FormData) {
  const { supabase, workspace } = await requireWorkspace();
  const file = form.get("file");
  if (!(file instanceof File) || !file.size || file.size > 900_000) fail("/app/people", "Choose a CSV file under 900 KB");
  const rows = parseCsv(await file.text()).slice(0, 1000)
    .flatMap((r) => { const p = person.safeParse(r); return p.success ? [{ ...p.data, workspace_id: workspace.id }] : []; });
  if (!rows.length) fail("/app/people", "No rows found. The file needs a header row with a name column");
  check((await supabase.from("people").insert(rows)).error);
}
export async function setStage(id: string, form: FormData) {
  const { supabase } = await requireWorkspace();
  check((await supabase.from("people").update({ stage: stage.parse(form.get("stage")) }).eq("id", id)).error);
}
export async function deletePerson(id: string) {
  const { supabase } = await requireWorkspace();
  check((await supabase.from("people").delete().eq("id", id)).error);
}
export async function addTask(form: FormData) {
  const { supabase, workspace } = await requireWorkspace();
  const title = z.string().trim().min(1).max(300).safeParse(form.get("title"));
  if (!title.success) fail("/app/tasks", "Enter a task");
  const due = z.iso.date().safeParse(form.get("due"));
  check((await supabase.from("tasks").insert({ title: title.data, due: due.success ? due.data : null, workspace_id: workspace.id })).error);
}
export async function toggleTask(id: string, done: boolean) {
  const { supabase } = await requireWorkspace();
  check((await supabase.from("tasks").update({ done }).eq("id", id)).error);
}
export async function saveSettings(form: FormData) {
  const { supabase, workspace } = await requireWorkspace();
  const v = z.object({ name: s(100), website: s(), pitch: s(2000) }).parse(Object.fromEntries(form));
  check((await supabase.from("workspaces").update(v).eq("id", workspace.id)).error);
  redirect("/app/settings?saved=1");
}

export async function logCall(id: string, form: FormData) {
  const { supabase, workspace } = await requireWorkspace();
  const outcome = z.enum(["No answer", "Voicemail", "Spoke", "Booked"]).parse(form.get("outcome"));
  const { data: p } = await supabase.from("people").select("name,notes").eq("id", id).single();
  if (!p) return;
  const day = (n: number) => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10);
  const next = outcome === "Booked" ? "booked" : outcome === "Spoke" ? "replied" : "contacted";
  const note = `${day(0)} call: ${outcome}\n${p.notes}`.slice(0, 4000);
  check((await supabase.from("people").update({ stage: next, notes: note }).eq("id", id)).error);
  if (outcome !== "Booked") check((await supabase.from("tasks").insert({ workspace_id: workspace.id, title: `Follow up with ${p.name}`, due: day(2) })).error);
}

export async function invite(form: FormData) {
  const { supabase, workspace } = await requireWorkspace();
  const email = z.email().safeParse(String(form.get("email") ?? "").trim().toLowerCase());
  if (!email.success) fail("/app/team", "Enter a valid email");
  if (!["team", "enterprise"].includes(workspace.plan)) fail("/app/team", "Invites need the Team plan");
  const { error } = await supabase.from("invites").upsert({ workspace_id: workspace.id, email: email.data }, { ignoreDuplicates: true });
  if (error) fail("/app/team", "Only the workspace owner can invite");
  revalidatePath("/app/team");
}
export async function revokeInvite(email: string) {
  const { supabase, workspace } = await requireWorkspace();
  check((await supabase.from("invites").delete().eq("workspace_id", workspace.id).eq("email", email)).error);
}
export async function removeMember(userId: string) {
  const { supabase } = await requireWorkspace();
  check((await supabase.from("members").delete().eq("user_id", userId)).error);
}
export async function acceptInvite(workspaceId: string) {
  const { supabase } = await requireWorkspace();
  const { data, error } = await supabase.rpc("accept_invite", { ws: z.uuid().parse(workspaceId) });
  if (error || !data) fail("/app/team", "Could not join. The team may be out of seats");
  revalidatePath("/app", "layout");
}
