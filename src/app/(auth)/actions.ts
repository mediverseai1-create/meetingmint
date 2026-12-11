"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { configured, db } from "@/lib/supabase/server";

const emailSchema = z.email(), passwordSchema = z.string().min(8).max(72);
const modes = ["login", "signup", "forgot-password", "reset-password"];
const site = () => process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function authenticate(mode: string, form: FormData) {
  if (!modes.includes(mode)) redirect("/login");
  function fail(text: string, key = "error", path = `/${mode}`): never { redirect(`${path}?${key}=${encodeURIComponent(text)}`); }
  if (!configured()) fail("Accounts are not configured yet");
  const supabase = await db();
  const email = emailSchema.safeParse(form.get("email")), password = passwordSchema.safeParse(form.get("password"));

  if (mode === "forgot-password") {
    if (!email.success) fail("Enter a valid email");
    await supabase.auth.resetPasswordForEmail(email.data, { redirectTo: `${site()}/auth/callback?next=/reset-password` });
    fail("If that account exists, a reset link is on its way", "message");
  }
  if (!password.success) fail("Password must be 8 to 72 characters");
  if (mode === "reset-password") {
    const { error } = await supabase.auth.updateUser({ password: password.data });
    if (error) fail(error.message);
    redirect("/app");
  }
  if (!email.success) fail("Enter a valid email");
  const creds = { email: email.data, password: password.data };
  if (mode === "signup") {
    const { data, error } = await supabase.auth.signUp({ ...creds, options: { emailRedirectTo: `${site()}/auth/callback` } });
    if (error) fail(error.message);
    if (!data.session) fail("Check your email to confirm your account", "message", "/login");
  } else {
    const { error } = await supabase.auth.signInWithPassword(creds);
    if (error) fail(error.message);
  }
  redirect("/app");
}

export async function logout() {
  await (await db()).auth.signOut();
  redirect("/login");
}
