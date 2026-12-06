// Generates lightweight SVG placeholder images and sample syllabus PDFs.
// Run: node scripts/generate-placeholders.mjs  — then replace files in /public with real photos/PDFs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..", "public");
mkdirSync(join(root, "images"), { recursive: true });
mkdirSync(join(root, "syllabus"), { recursive: true });

const palettes = [
  ["#14365C", "#2D5F8F"], ["#1F4E5F", "#3E8A8A"], ["#3B2F5C", "#6A5A9A"],
  ["#5C3A14", "#A56A2D"], ["#1E4D2B", "#4C8A5A"], ["#5C1F2E", "#9A4458"],
];

function skyline(w, h, seed) {
  // Simple deterministic "campus" silhouette.
  let x = 0, d = "", s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  d += `M0 ${h}`;
  while (x < w) {
    const bw = 60 + rnd() * 140, bh = h * (0.18 + rnd() * 0.3);
    d += ` L${x} ${h - bh} L${x + bw} ${h - bh}`;
    x += bw;
  }
  return d + ` L${w} ${h} Z`;
}

function svg({ w, h, label, sub, p, seed }) {
  const [a, b] = p;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient>
<pattern id="d" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#fff" opacity=".08"/></pattern></defs>
<rect width="${w}" height="${h}" fill="url(#g)"/><rect width="${w}" height="${h}" fill="url(#d)"/>
<circle cx="${w * 0.8}" cy="${h * 0.28}" r="${h * 0.12}" fill="#E0A526" opacity=".35"/>
<path d="${skyline(w, h, seed)}" fill="#0b1f36" opacity=".45"/>
<text x="${w / 2}" y="${h / 2}" text-anchor="middle" font-family="Georgia,serif" font-size="${Math.round(h / 12)}" fill="#fff" opacity=".92">${label}</text>
${sub ? `<text x="${w / 2}" y="${h / 2 + h / 12}" text-anchor="middle" font-family="Arial,sans-serif" font-size="${Math.round(h / 28)}" fill="#fff" opacity=".7">${sub}</text>` : ""}
</svg>`;
}

const images = {
  "hero-campus": ["", "", 1600, 900],
  "about-campus": ["Main Academic Block", "Placeholder photo", 1200, 800],
  library: ["Central Library", "", 800, 520],
  labs: ["Laboratories", "", 800, 520],
  hostel: ["Hostels", "", 800, 520],
  sports: ["Sports Complex", "", 800, 520],
  cafeteria: ["Cafeteria", "", 800, 520],
  health: ["Health Centre", "", 800, 520],
  "news-exams": ["Examinations", "", 800, 450],
  "news-fest": ["Prakriti 2027", "", 800, 450],
  "news-racing": ["Team Garuda Racing", "", 800, 450],
  "news-research": ["AI Research", "", 800, 450],
  "news-placements": ["Placements 2026", "", 800, 450],
  "news-conclave": ["Industry Conclave", "", 800, 450],
  "og-image": ["Northbridge Institute of Engineering & Technology", "Bhubaneswar · Est. 1998", 1200, 630],
};
const galleryLabels = ["Academic Block", "Robotics Lab", "Convocation", "Cricket Ground", "Cultural Night", "Library Hall", "Hackathon", "NSS Drive"];
galleryLabels.forEach((l, i) => (images[`gallery-${i + 1}`] = [l, "", 1200, 800]));

Object.entries(images).forEach(([name, [label, sub, w, h]], i) => {
  writeFileSync(join(root, "images", `${name}.svg`), svg({ w, h, label, sub, p: palettes[i % palettes.length], seed: i + 7 }));
});

// Minimal valid one-page PDF.
function pdf(title) {
  const text = `BT /F1 20 Tf 72 720 Td (${title}) Tj 0 -32 Td /F1 12 Tf (Sample syllabus placeholder - replace this file with the official syllabus PDF.) Tj ET`;
  const objs = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${text.length} >>\nstream\n${text}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  let out = "%PDF-1.4\n";
  const offsets = [];
  objs.forEach((o, i) => { offsets.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("");
  out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return out;
}
const syllabi = {
  "btech-cse": "B.Tech CSE", "btech-cse-aiml": "B.Tech CSE (AI & ML)", "mtech-cse": "M.Tech CSE",
  "btech-ece": "B.Tech ECE", "mtech-vlsi": "M.Tech VLSI & Embedded Systems", "btech-eee": "B.Tech EEE",
  "mtech-power": "M.Tech Power Systems", "btech-me": "B.Tech Mechanical", "mtech-manufacturing": "M.Tech Manufacturing",
  "btech-ce": "B.Tech Civil", "mtech-structural": "M.Tech Structural", mba: "MBA",
};
Object.entries(syllabi).forEach(([f, t]) => writeFileSync(join(root, "syllabus", `${f}.pdf`), pdf(`${t} - Syllabus`)));
console.log("Placeholders generated.");
