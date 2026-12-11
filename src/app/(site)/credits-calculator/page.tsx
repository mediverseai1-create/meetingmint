import { Calc } from "./Calc";
export const metadata = { title: "Credit Calculator" };
export default function Page() {
  return (
    <>
      <section className="green py-20 text-center"><div className="wrap"><h1 className="h1">How many credits will you need?</h1></div></section>
      <section className="py-16"><div className="wrap"><Calc />
        <h2 className="h2 mt-16 text-center">What never costs a credit</h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-black/65">Your CRM, tasks, imports, exports and every free tool on this site.</p>
      </div></section>
    </>
  );
}
