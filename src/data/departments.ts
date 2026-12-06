// Departments and their programmes. Put syllabus PDFs in /public/syllabus/ and reference them here.
export type Level = "UG" | "PG" | "PhD";

export type Program = {
  name: string;
  level: Level;
  duration: string;
  eligibility: string;
  intake: number;
  syllabus?: string;
};

export type Department = {
  slug: string;
  name: string;
  short: string;
  summary: string;
  programs: Program[];
};

const btechElig = "10+2 with Physics, Mathematics and Chemistry/CS (min. 45%, 40% for reserved categories); valid JEE Main / OJEE rank";
const mtechElig = "B.E./B.Tech in a relevant branch with min. 60% (55% reserved); GATE score preferred";
const phdElig = "M.E./M.Tech with min. 60% or equivalent CGPA; entrance test and interview";

export const departments: Department[] = [
  {
    slug: "cse",
    name: "Computer Science & Engineering",
    short: "CSE",
    summary: "Software systems, algorithms, AI and cloud computing, with dedicated labs for machine learning and cybersecurity.",
    programs: [
      { name: "B.Tech Computer Science & Engineering", level: "UG", duration: "4 years", eligibility: btechElig, intake: 240, syllabus: "/syllabus/btech-cse.pdf" },
      { name: "B.Tech CSE (AI & Machine Learning)", level: "UG", duration: "4 years", eligibility: btechElig, intake: 120, syllabus: "/syllabus/btech-cse-aiml.pdf" },
      { name: "M.Tech Computer Science & Engineering", level: "PG", duration: "2 years", eligibility: mtechElig, intake: 18, syllabus: "/syllabus/mtech-cse.pdf" },
      { name: "Ph.D. Computer Science", level: "PhD", duration: "3–5 years", eligibility: phdElig, intake: 8 },
    ],
  },
  {
    slug: "ece",
    name: "Electronics & Communication Engineering",
    short: "ECE",
    summary: "VLSI design, embedded systems, signal processing and 5G communication, backed by an industry-sponsored VLSI lab.",
    programs: [
      { name: "B.Tech Electronics & Communication Engineering", level: "UG", duration: "4 years", eligibility: btechElig, intake: 120, syllabus: "/syllabus/btech-ece.pdf" },
      { name: "M.Tech VLSI & Embedded Systems", level: "PG", duration: "2 years", eligibility: mtechElig, intake: 18, syllabus: "/syllabus/mtech-vlsi.pdf" },
      { name: "Ph.D. Electronics", level: "PhD", duration: "3–5 years", eligibility: phdElig, intake: 6 },
    ],
  },
  {
    slug: "eee",
    name: "Electrical & Electronics Engineering",
    short: "EEE",
    summary: "Power systems, electric vehicles, renewable energy and control, including a 100 kW rooftop solar research facility.",
    programs: [
      { name: "B.Tech Electrical & Electronics Engineering", level: "UG", duration: "4 years", eligibility: btechElig, intake: 60, syllabus: "/syllabus/btech-eee.pdf" },
      { name: "M.Tech Power Systems", level: "PG", duration: "2 years", eligibility: mtechElig, intake: 12, syllabus: "/syllabus/mtech-power.pdf" },
    ],
  },
  {
    slug: "me",
    name: "Mechanical Engineering",
    short: "ME",
    summary: "Design, manufacturing, thermal engineering and robotics, with a CNC workshop and an additive manufacturing centre.",
    programs: [
      { name: "B.Tech Mechanical Engineering", level: "UG", duration: "4 years", eligibility: btechElig, intake: 60, syllabus: "/syllabus/btech-me.pdf" },
      { name: "M.Tech Manufacturing Engineering", level: "PG", duration: "2 years", eligibility: mtechElig, intake: 12, syllabus: "/syllabus/mtech-manufacturing.pdf" },
      { name: "Ph.D. Mechanical Engineering", level: "PhD", duration: "3–5 years", eligibility: phdElig, intake: 5 },
    ],
  },
  {
    slug: "ce",
    name: "Civil Engineering",
    short: "CE",
    summary: "Structural, geotechnical, transportation and environmental engineering, with a NABL-accredited materials testing lab.",
    programs: [
      { name: "B.Tech Civil Engineering", level: "UG", duration: "4 years", eligibility: btechElig, intake: 60, syllabus: "/syllabus/btech-ce.pdf" },
      { name: "M.Tech Structural Engineering", level: "PG", duration: "2 years", eligibility: mtechElig, intake: 12, syllabus: "/syllabus/mtech-structural.pdf" },
    ],
  },
  {
    slug: "mba",
    name: "School of Management",
    short: "MBA",
    summary: "A two-year MBA with specialisations in Marketing, Finance, HR, Business Analytics and Operations.",
    programs: [
      { name: "Master of Business Administration (MBA)", level: "PG", duration: "2 years", eligibility: "Graduation in any discipline with min. 50% (45% reserved); valid CAT / MAT / XAT / OJEE score", intake: 120, syllabus: "/syllabus/mba.pdf" },
    ],
  },
];
