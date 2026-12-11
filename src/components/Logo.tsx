export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-2xl font-semibold tracking-tight ${dark ? "text-forest" : "text-white"}`}>
      Meeting
      <span className="-ml-2 text-teal">Mint</span>
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden className="text-teal">
        <path fill="currentColor" d="M20 3C10 3 4 8 4 15c0 2 .6 3.6 1.5 4.8C8 14 12 11 16 9.500C12 12.500 9 16 7.500 21c1 .6 2.2 1 3.8 1C18 22 21 14 20 3Z" />
      </svg>
    </span>
  );
}
