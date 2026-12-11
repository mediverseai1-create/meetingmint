export const metadata = { title: "Area Code Lookup" };

const codes: [string, string, string][] = [
  ["202", "Washington, DC", "America/New_York"], ["212", "New York, NY", "America/New_York"], ["305", "Miami, FL", "America/New_York"], ["404", "Atlanta, GA", "America/New_York"], ["617", "Boston, MA", "America/New_York"], ["215", "Philadelphia, PA", "America/New_York"], ["704", "Charlotte, NC", "America/New_York"],
  ["312", "Chicago, IL", "America/Chicago"], ["214", "Dallas, TX", "America/Chicago"], ["512", "Austin, TX", "America/Chicago"], ["713", "Houston, TX", "America/Chicago"], ["612", "Minneapolis, MN", "America/Chicago"], ["615", "Nashville, TN", "America/Chicago"],
  ["303", "Denver, CO", "America/Denver"], ["801", "Salt Lake City, UT", "America/Denver"], ["602", "Phoenix, AZ", "America/Phoenix"],
  ["213", "Los Angeles, CA", "America/Los_Angeles"], ["415", "San Francisco, CA", "America/Los_Angeles"], ["206", "Seattle, WA", "America/Los_Angeles"], ["503", "Portland, OR", "America/Los_Angeles"], ["702", "Las Vegas, NV", "America/Los_Angeles"],
  ["907", "Alaska", "America/Anchorage"], ["808", "Hawaii", "Pacific/Honolulu"], ["416", "Toronto, ON", "America/Toronto"], ["514", "Montreal, QC", "America/Toronto"], ["604", "Vancouver, BC", "America/Vancouver"], ["403", "Calgary, AB", "America/Edmonton"],
];

export default async function AreaCodes({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? "").trim().toLowerCase();
  const rows = codes.filter(([c, place]) => !q || c.startsWith(q) || place.toLowerCase().includes(q));
  const time = (zone: string) => new Date().toLocaleTimeString("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit" });
  return (
    <>
      <section className="green py-20 text-center"><div className="wrap"><h1 className="h1">Area code lookup</h1><p className="mt-4 text-white/80">Major US and Canadian codes with local time. Not a complete directory.</p>
        <form className="mx-auto mt-8 flex max-w-md gap-2"><input name="q" defaultValue={q} className="field" placeholder="Code or city" aria-label="Code or city" /><button className="btn btn-sm btn-lime">Look up</button></form></div></section>
      <section className="py-16"><div className="wrap max-w-[820px]">
        <table className="w-full text-left"><thead className="text-black/50"><tr><th className="py-2">Code</th><th>Location</th><th>Local time</th></tr></thead>
          <tbody>{rows.map(([c, place, zone]) => <tr key={c} className="border-t border-black/10"><td className="py-2 font-semibold">{c}</td><td>{place}</td><td>{time(zone)}</td></tr>)}</tbody></table>
        {!rows.length && <p className="mt-6">No match in this list.</p>}
      </div></section>
    </>
  );
}
