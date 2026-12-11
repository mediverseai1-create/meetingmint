import Link from "next/link";
import { requireWorkspace } from "@/lib/session";
import { Generator, Result } from "../Generator";

export default async function Profile() {
  const { workspace } = await requireWorkspace();
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-semibold">Ideal Customer Profile</h1>
      <p className="text-sm text-black/55">Add your website and pitch in <Link href="/app/settings" className="text-sea underline">Settings</Link> first. The address is used as context only; the page itself is not read.</p>
      <Generator tasks={["profile"]} />
      {workspace.icp && <div className="panel"><h2 className="mb-4 font-semibold">Current profile</h2><Result content={workspace.icp} /></div>}
    </div>
  );
}
