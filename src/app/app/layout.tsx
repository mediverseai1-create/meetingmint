import Link from "next/link";
import { Logo } from "@/components/Logo";
import { requireWorkspace } from "@/lib/session";
import { logout } from "../(auth)/actions";

export const metadata = { title: "Workspace" };
const links = [["/app", "My Day"], ["/app/assistant", "AI Assistant"], ["/app/people", "People"], ["/app/calls", "Call Queue"], ["/app/tasks", "Tasks"], ["/app/profile", "Customer Profile"], ["/app/team", "Team"], ["/app/billing", "Billing"], ["/app/settings", "Settings"]];

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, workspace } = await requireWorkspace();
  return (
    <div className="min-h-screen bg-[#f5f7f6] md:grid md:grid-cols-[230px_minmax(0,1fr)]">
      <aside className="flex min-w-0 flex-col gap-1 bg-night p-4 text-sm text-white/80 md:sticky md:top-0 md:h-screen">
        <Link href="/app" className="mb-4"><Logo /></Link>
        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          {links.map(([h, l]) => <Link key={h} href={h} className="whitespace-nowrap rounded-lg px-3 py-2 hover:bg-white/10">{l}</Link>)}
        </nav>
        <div className="md:mt-auto">
          <p className="px-3 text-xs text-white/50">{workspace.credits.toLocaleString("en-US")} credits · {workspace.plan}</p>
          <p className="truncate px-3 py-2 text-xs">{user.email}</p>
          <form action={logout}><button className="rounded-lg px-3 py-2 hover:bg-white/10">Log out</button></form>
        </div>
      </aside>
      <main className="p-5 md:p-10">{children}</main>
    </div>
  );
}
