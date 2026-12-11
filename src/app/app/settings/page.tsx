import Link from "next/link";
import { requireWorkspace } from "@/lib/session";
import { saveSettings } from "../actions";

export default async function Settings({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams;
  const { workspace, user } = await requireWorkspace();
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-3xl font-semibold">Settings</h1>
      {saved && <p role="status" className="rounded-lg bg-mint/60 p-3 text-sm">Saved.</p>}
      <form action={saveSettings} className="panel space-y-4">
        <label className="block text-sm font-medium">Workspace name<input name="name" defaultValue={workspace.name} className="field mt-1" /></label>
        <label className="block text-sm font-medium">Your website<input name="website" defaultValue={workspace.website} className="field mt-1" /></label>
        <label className="block text-sm font-medium">What you sell, to whom, and your proof<textarea name="pitch" rows={6} maxLength={2000} defaultValue={workspace.pitch} className="field mt-1" /></label>
        <button className="btn btn-sm btn-dark">Save</button>
      </form>
      <p className="text-sm text-black/55">Signed in as {user.email}. <Link className="text-sea underline" href="/reset-password">Change password</Link></p>
    </div>
  );
}
