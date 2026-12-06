// Core institutional details. Edit here — used in the navbar, footer, SEO tags and structured data.
export const site = {
  name: "Northbridge Institute of Engineering & Technology",
  shortName: "NIET",
  tagline: "Engineering minds. Building futures.",
  description:
    "Northbridge Institute of Engineering & Technology (NIET), Bhubaneswar is a NAAC 'A+' accredited engineering college offering B.Tech, M.Tech, MBA and Ph.D. programmes with strong industry placements.",
  type: "Engineering College",
  established: 1998,
  affiliation: "Kalinga State Technical University",
  approvals: "Approved by AICTE, New Delhi",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.northbridge.edu.in",
  address: {
    street: "Plot 42, Knowledge Park, Patia",
    city: "Bhubaneswar",
    region: "Odisha",
    postalCode: "751024",
    country: "India",
    countryCode: "IN",
  },
  geo: { lat: 20.3534, lng: 85.8193 },
  phone: "+91 674 230 4500",
  admissionsPhone: "+91 98610 45000",
  email: "info@northbridge.edu.in",
  admissionsEmail: "admissions@northbridge.edu.in",
  placementEmail: "placements@northbridge.edu.in",
  officeHours: "Mon–Sat, 9:00 AM – 5:00 PM",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Patia,+Bhubaneswar,+Odisha&z=14&output=embed",
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    youtube: "https://youtube.com/",
    x: "https://x.com/",
  },
} as const;

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about/",
    children: [
      { label: "Our History", href: "/about/#history" },
      { label: "Vision & Mission", href: "/about/#vision" },
      { label: "Principal's Message", href: "/about/#principal" },
      { label: "Accreditations", href: "/about/#accreditations" },
      { label: "Leadership", href: "/about/#leadership" },
    ],
  },
  {
    label: "Academics",
    href: "/academics/",
    children: [
      { label: "Departments & Programmes", href: "/academics/" },
      { label: "Faculty", href: "/faculty/" },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions/",
    children: [
      { label: "Admission Process", href: "/admissions/#process" },
      { label: "Important Dates", href: "/admissions/#dates" },
      { label: "Fee Structure", href: "/admissions/#fees" },
      { label: "Scholarships", href: "/admissions/#scholarships" },
      { label: "FAQ", href: "/admissions/#faq" },
    ],
  },
  { label: "Placements", href: "/placements/" },
  { label: "Campus Life", href: "/campus-life/" },
  { label: "News & Events", href: "/news/" },
  { label: "Contact", href: "/contact/" },
];
