import { yearWise } from "@/data/placements";

/** Dependency-free, accessible SVG bar chart (placement %) with average package labels. */
export function PlacementChart() {
  const W = 640, H = 300, pad = { l: 44, r: 16, t: 28, b: 40 };
  const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
  const min = 60, max = 100;
  const bw = iw / yearWise.length;
  const y = (v: number) => pad.t + ih - ((v - min) / (max - min)) * ih;
  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-labelledby="chart-title chart-desc">
        <title id="chart-title">Year-wise placement percentage, 2021 to 2026</title>
        <desc id="chart-desc">{yearWise.map((d) => `${d.year}: ${d.placed}% placed, average ₹${d.average} LPA`).join("; ")}</desc>
        {[60, 70, 80, 90, 100].map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#E2E8F0" />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="12" fill="#475569">{t}%</text>
          </g>
        ))}
        {yearWise.map((d, i) => {
          const x = pad.l + i * bw + bw * 0.2, w = bw * 0.6;
          const last = i === yearWise.length - 1;
          return (
            <g key={d.year}>
              <rect x={x} y={y(d.placed)} width={w} height={pad.t + ih - y(d.placed)} rx="6" fill={last ? "#E0A526" : "#14365C"} />
              <text x={x + w / 2} y={y(d.placed) - 8} textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F2A49">{d.placed}%</text>
              <text x={x + w / 2} y={H - pad.b + 18} textAnchor="middle" fontSize="13" fill="#334155">{d.year}</text>
              <text x={x + w / 2} y={H - pad.b + 34} textAnchor="middle" fontSize="11" fill="#475569">₹{d.average} LPA</text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-sm text-slate-600">Bars show % of eligible students placed; labels below show average package.</figcaption>
    </figure>
  );
}
