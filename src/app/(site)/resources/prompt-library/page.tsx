import { prompts } from "@/content/posts";
import { Cta } from "@/components/blocks";
export const metadata = { title: "AI Prompt Library" };
export default function Prompts() {
  return (
    <>
      <section className="green py-20 text-center"><div className="wrap"><h1 className="h1">AI prompt library for B2B sales</h1><p className="mt-4 text-white/80">Replace the bracketed parts and check the output.</p></div></section>
      <section className="py-20"><div className="wrap max-w-[920px] space-y-5">{prompts.map(([t, p]) => <div key={t} className="panel"><h2 className="text-lg font-semibold">{t}</h2><p className="mt-3 select-all rounded-lg bg-black/5 p-4 font-mono text-sm">{p}</p></div>)}</div></section>
      <Cta title="Skip the copy and paste." text="MeetingMint fills in your context for you." />
    </>
  );
}
