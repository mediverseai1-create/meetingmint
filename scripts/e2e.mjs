// End-to-end test against a running app and a real Supabase project.
// Creates three temporary users and removes them afterwards.
// Usage: npm start, then: node --env-file=.env.local scripts/e2e.mjs
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { randomUUID } from "node:crypto";

const APP = process.env.APP_URL ?? "http://localhost:3000";
const { NEXT_PUBLIC_SUPABASE_URL: URL_, NEXT_PUBLIC_SUPABASE_ANON_KEY: ANON, SUPABASE_SERVICE_ROLE_KEY: SERVICE } = process.env;
const opts = { auth: { persistSession: false } };
const admin = createClient(URL_, SERVICE, opts);
let failed = 0;
const ok = (name, cond, extra = "") => { console.log(`${cond ? "PASS" : "FAIL"} ${name}${cond ? "" : " " + extra}`); if (!cond) failed++; };
const users = [], tag = randomUUID().slice(0, 8);

async function makeUser(n) {
  const email = `e2e-${n}-${tag}@example.com`, password = randomUUID();
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw error;
  users.push(data.user.id);
  const client = createClient(URL_, ANON, opts);
  await client.auth.signInWithPassword({ email, password });
  const jar = new Map();
  const ssr = createServerClient(URL_, ANON, { cookies: { getAll: () => [...jar].map(([name, value]) => ({ name, value })), setAll: (l) => l.forEach((c) => jar.set(c.name, c.value)) } });
  await ssr.auth.signInWithPassword({ email, password });
  const cookie = [...jar].map(([k, v]) => `${k}=${v}`).join("; ");
  return { id: data.user.id, email, password, client, cookie };
}

const get = async (path, cookie = "") => { const r = await fetch(APP + path, { headers: { cookie }, redirect: "manual" }); return { status: r.status, html: await r.text(), headers: r.headers }; };
const decode = (s) => s.replaceAll("&quot;", '"').replaceAll("&#x27;", "'").replaceAll("&amp;", "&");

// Submit a server-action form the way a browser without JavaScript does.
async function submit(path, match, fields, cookie = "") {
  const { html } = await get(path, cookie);
  const form = [...html.matchAll(/<form[^>]*>[\s\S]*?<\/form>/g)].map((m) => m[0]).find((f) => f.includes(match));
  if (!form) return { status: 0, location: "form not found: " + match };
  const body = new FormData();
  for (const [tag_] of form.matchAll(/<input[^>]*type="hidden"[^>]*>/g)) {
    const name = tag_.match(/name="([^"]*)"/)?.[1];
    if (name) body.append(decode(name), decode(tag_.match(/value="([^"]*)"/)?.[1] ?? ""));
  }
  for (const [k, v] of Object.entries(fields)) body.append(k, ...(Array.isArray(v) ? v : [v]));
  const r = await fetch(APP + path, { method: "POST", body, headers: { cookie, origin: APP }, redirect: "manual" });
  return { status: r.status, location: r.headers.get("location") ?? r.headers.get("x-action-redirect") ?? "", headers: r.headers };
}

const ai = async (cookie, body) => { const r = await fetch(APP + "/api/ai", { method: "POST", headers: { cookie, "content-type": "application/json" }, body: JSON.stringify(body) }); return { status: r.status, ...(await r.json()) }; };

try {
  const A = await makeUser("a"), B = await makeUser("b");
  const ws = async (u) => (await u.client.from("workspaces").select("*").single()).data;
  const a = await ws(A), b = await ws(B);
  ok("signup creates a workspace with 1000 credits", a?.credits === 1000 && b?.credits === 1000 && a.id !== b.id);

  let r = await submit("/login", 'name="password"', { email: A.email, password: "wrong-password" });
  ok("wrong password is rejected", r.location.includes("/login?error"), r.location);
  r = await submit("/login", 'name="password"', { email: A.email, password: A.password });
  ok("login form signs in", r.location.startsWith("/app"), `${r.status} ${r.location}`);

  ok("signed-out visitor is redirected", (await get("/app")).status === 307);
  for (const p of ["/app", "/app/people", "/app/calls", "/app/tasks", "/app/assistant", "/app/profile", "/app/team", "/app/billing", "/app/settings"]) {
    const page = await get(p, A.cookie);
    ok(`page ${p}`, page.status === 200 && page.html.includes("<h1"), page.status);
  }

  await submit("/app/settings", 'name="pitch"', { name: "Test space", website: "example.com", pitch: "We sell onboarding software to sales teams of 10 to 50 people." }, A.cookie);
  ok("settings save", (await ws(A)).name === "Test space");
  await submit("/app/people", 'name="notes"', { name: "Pat Sample", title: "VP Sales", company: "Northwind", email: "pat@example.com", phone: "+14155550123", notes: "Hiring three sellers." }, A.cookie);
  await submit("/app/people", 'name="file"', { file: [new Blob(['name,company\n"Lee, Kim",Harbor\n=HYPERLINK(1),X'], { type: "text/csv" }), "p.csv"] }, A.cookie);
  const people = (await A.client.from("people").select("*")).data ?? [];
  ok("add contact and import CSV", people.length === 3 && people.some((p) => p.name === "Lee, Kim"), people.length);
  const pat = people.find((p) => p.name === "Pat Sample");
  const csv = await get("/api/people/export", A.cookie);
  ok("export CSV, formulas neutralised", csv.status === 200 && csv.html.includes("Pat Sample") && csv.html.includes("'=HYPERLINK"));
  await submit("/app/tasks", 'name="due"', { title: "Send recap", due: "2030-01-01" }, A.cookie);
  ok("add task", (await A.client.from("tasks").select("id")).data?.length === 1);
  await submit("/app/calls", 'value="Voicemail"', { outcome: "Voicemail" }, A.cookie);
  const after = (await A.client.from("people").select("stage,notes").eq("id", pat.id).single()).data;
  ok("log a call: stage and follow-up", after.stage === "contacted" && (await A.client.from("tasks").select("id")).data.length === 2);

  ok("other user sees none of it", (await B.client.from("people").select("id")).data.length === 0);
  ok("user cannot raise own credits", !!(await A.client.from("workspaces").update({ credits: 99999 }).eq("id", a.id)).error);
  ok("user cannot call spend_credits", !!(await A.client.rpc("spend_credits", { ws: a.id, amount: -500 })).error);
  ok("AI refuses another user's contact", (await ai(B.cookie, { task: "email", personId: pat.id })).status === 404);

  let spent = 0;
  for (const [task, cost] of [["profile", 20], ["research", 10], ["email", 5], ["script", 5]]) {
    const res = await ai(A.cookie, { task, personId: task === "profile" ? undefined : pat.id, notes: "" });
    if (res.status === 200) spent += cost;
    ok(`AI ${task}`, res.status === 200 && res.content, `${res.status} ${res.error ?? ""}`);
    if (res.content) console.log("     keys:", Object.keys(res.content).join(", "));
  }
  ok("credits deducted exactly", (await ws(A)).credits === 1000 - spent);
  ok("drafts saved", (await A.client.from("drafts").select("id")).data.length === (spent ? 4 : 0));

  await admin.from("workspaces").update({ plan: "team", seats: 2 }).eq("id", a.id);
  await submit("/app/team", 'name="email"', { email: B.email }, A.cookie);
  ok("owner invites", (await B.client.rpc("my_invites")).data?.length === 1);
  await submit("/app/team", ">Join<", {}, B.cookie);
  ok("invitee joins and sees shared contacts", (await B.client.from("people").select("id")).data.length === 3);
  const C = await makeUser("c");
  const c = await ws(C);
  await admin.from("workspaces").update({ plan: "team", seats: 3 }).eq("id", c.id);
  await C.client.from("invites").insert({ workspace_id: c.id, email: A.email });
  ok("owner with teammates cannot join another team", (await A.client.rpc("accept_invite", { ws: c.id })).data === false);
  await submit("/app/team", ">Remove<", {}, A.cookie);
  ok("removed member loses access and keeps own workspace", (await B.client.from("people").select("id")).data.length === 0 && (await ws(B))?.id === b.id);

  r = await submit("/demo", 'name="message"', { name: "E2E", email: A.email, message: "test", company_url: "" });
  ok("demo request stored", (await admin.from("demo_requests").select("id").eq("email", A.email)).data?.length === 1, r.location);
} catch (e) {
  ok("script completed", false, e.message);
} finally {
  await admin.from("demo_requests").delete().like("email", `e2e-%-${tag}@example.com`);
  for (const id of users) await admin.auth.admin.deleteUser(id);
  const left = (await admin.from("workspaces").select("id").in("owner_id", users)).data?.length ?? -1;
  ok("temporary users and data removed", left === 0, left);
  console.log(failed ? `${failed} FAILED` : "ALL PASSED");
  process.exit(failed ? 1 : 0);
}
