import { db, configured } from "@/lib/supabase/server";
import { toCsv } from "@/lib/csv";

export async function GET() {
  if (!configured()) return new Response("Not configured", { status: 503 });
  const supabase = await db();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return new Response("Unauthorized", { status: 401 });
  const keys = ["name", "title", "company", "email", "phone", "stage", "notes"];
  const { data, error } = await supabase.from("people").select(keys.join(",")).order("created_at");
  if (error) return new Response("Export failed", { status: 500 });
  return new Response(toCsv(keys, data as unknown as Record<string, unknown>[]), { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": 'attachment; filename="people.csv"' } });
}
