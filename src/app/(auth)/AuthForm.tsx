import Link from "next/link";
import { Logo } from "@/components/Logo";
import { authenticate } from "./actions";

const modes = {
  login: { title: "Welcome back", button: "Log in", fields: ["email", "password"] },
  signup: { title: "Create your free account", button: "Start free", fields: ["email", "password"] },
  "forgot-password": { title: "Reset your password", button: "Send reset link", fields: ["email"] },
  "reset-password": { title: "Choose a new password", button: "Save password", fields: ["password"] },
};

export type Search = Promise<{ error?: string; message?: string }>;

export async function AuthForm({ mode, searchParams }: { mode: keyof typeof modes; searchParams: Search }) {
  const m = modes[mode];
  const { error, message } = await searchParams;
  return (
    <div className="green grid min-h-screen place-items-center p-5">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-6 flex justify-center"><Logo /></Link>
        <form action={authenticate.bind(null, mode)} className="panel space-y-4 !p-8 text-ink">
          <h1 className="text-2xl font-semibold">{m.title}</h1>
          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          {message && <p role="status" className="rounded-lg bg-mint/60 p-3 text-sm">{message}</p>}
          {m.fields.map((f) => (
            <label key={f} className="block text-sm font-medium capitalize">{f}
              <input className="field mt-1" name={f} type={f} required minLength={f === "password" ? 8 : undefined} autoComplete={f === "email" ? "email" : mode === "login" ? "current-password" : "new-password"} />
            </label>
          ))}
          <button className="btn btn-dark w-full">{m.button}</button>
          <p className="flex justify-between text-sm text-sea">
            {mode === "login" ? <><Link href="/signup">Create account</Link><Link href="/forgot-password">Forgot password?</Link></> : <Link href="/login">Back to log in</Link>}
          </p>
        </form>
      </div>
    </div>
  );
}
