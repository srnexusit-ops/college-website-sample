import { recruiters } from "@/data/placements";

/** Recruiter "logo" strip. Uses text wordmarks; swap for <img> logos once you have them. */
export function RecruiterStrip() {
  const Row = ({ hidden }: { hidden?: boolean }) => (
    <ul className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={hidden || undefined}>
      {recruiters.map((r) => (
        <li key={r} className="whitespace-nowrap rounded-xl border border-slate-200 bg-white px-6 py-4 font-serif text-lg font-semibold text-slate-600">{r}</li>
      ))}
    </ul>
  );
  return (
    <div className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="marquee-track flex w-max"><Row /><Row hidden /></div>
    </div>
  );
}
