// Headline numbers on the home page.
export const stats = [
  { value: 4200, suffix: "+", label: "Students enrolled" },
  { value: 260, suffix: "+", label: "Faculty members" },
  { value: 92, suffix: "%", label: "Placement rate (2026)" },
  { value: 28, suffix: "", label: "Years of excellence" },
];

export const highlights = [
  {
    title: "NAAC 'A+' & NBA accredited",
    body: "Five of our B.Tech programmes carry NBA accreditation, and the institute holds a NAAC 'A+' grade (CGPA 3.41).",
    icon: "award",
  },
  {
    title: "Industry-integrated curriculum",
    body: "Every programme includes a semester-long internship and electives co-designed with our recruiting partners.",
    icon: "briefcase",
  },
  {
    title: "Research & innovation",
    body: "Seven funded research centres, a DST-supported incubator and 140+ patents filed by students and faculty.",
    icon: "flask",
  },
  {
    title: "A 62-acre green campus",
    body: "Residential campus with hostels for 2,400 students, a central library, sports complex and solar-powered labs.",
    icon: "leaf",
  },
] as const;
