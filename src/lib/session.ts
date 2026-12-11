import { redirect } from "next/navigation";
import { connection } from "next/server";
import { configured, db } from "./supabase/server";

export async function requireWorkspace() {
  await connection(); // never prerender signed-in pages
  if (!configured()) redirect("/login?error=Accounts+are+not+configured+yet");
  const supabase = await db();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: workspace, error } = await supabase.from("workspaces").select("*").single();
  if (error || !workspace) throw new Error("Workspace not found. Has supabase/schema.sql been run?");
  return { supabase, user, workspace };
}
