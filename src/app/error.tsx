"use client";
export default function Error({ reset }: { reset: () => void }) {
  return <div className="grid min-h-[60vh] place-items-center p-6 text-center"><div><h1 className="text-2xl font-semibold">Something went wrong.</h1><button className="btn btn-dark mt-6" onClick={reset}>Try again</button></div></div>;
}
