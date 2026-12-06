// News & events. `slug` becomes the URL: /news/<slug>/. Dates are ISO (YYYY-MM-DD).
export type NewsCategory = "News" | "Event" | "Notice" | "Achievement";

export type NewsItem = {
  slug: string;
  title: string;
  date: string;
  category: NewsCategory;
  excerpt: string;
  image: string;
  body: string[];
  eventDetails?: { venue: string; time: string };
};

export const news: NewsItem[] = [
  {
    slug: "end-semester-exam-schedule",
    title: "End-semester examination schedule (Odd Semester 2026) published",
    date: "2026-11-28",
    category: "Notice",
    excerpt: "Theory exams begin 12 December 2026. Admit cards are available on the student portal from 5 December.",
    image: "/images/news-exams.svg",
    body: [
      "The Office of the Controller of Examinations has published the timetable for the odd-semester end examinations. Theory papers begin on 12 December 2026 and conclude on 24 December 2026.",
      "Admit cards can be downloaded from the student portal from 5 December. Students with attendance below 75% should contact their department head before 3 December.",
      "Practical examinations will be held in the week of 5 January 2027 as per department-wise schedules.",
    ],
  },
  {
    slug: "prakriti-2027-registrations",
    title: "Prakriti 2027: registrations open for the annual techno-cultural fest",
    date: "2026-11-20",
    category: "Event",
    excerpt: "Three days of hackathons, robo-wars, music and theatre. Open to students from all colleges.",
    image: "/images/news-fest.svg",
    eventDetails: { venue: "NIET Campus, Bhubaneswar", time: "6–8 February 2027" },
    body: [
      "Prakriti, NIET's annual techno-cultural festival, returns for its 19th edition from 6 to 8 February 2027.",
      "This year's line-up includes a 24-hour hackathon, robo-wars, a drone racing challenge, a battle of the bands, street theatre and a pro-show night.",
      "Registrations are open to students from all recognised colleges until 20 January 2027. Accommodation is available for outstation participants on request.",
    ],
  },
  {
    slug: "team-garuda-formula-bharat",
    title: "Team Garuda Racing finishes 3rd overall at Formula Bharat 2026",
    date: "2026-11-02",
    category: "Achievement",
    excerpt: "Our student-built electric race car also won the Best Design award in the EV category.",
    image: "/images/news-racing.svg",
    body: [
      "Team Garuda Racing, a 42-member student team from Mechanical, Electrical and Electronics engineering, finished third overall at Formula Bharat 2026 held at Kari Motor Speedway, Coimbatore.",
      "The team's car, GR-07, is the first fully electric car built by the club and also won the Best Design award in the EV category.",
      "The Principal congratulated the team and announced additional funding for next year's build.",
    ],
  },
  {
    slug: "ai-research-centre-grant",
    title: "Centre for AI & Data Science receives ₹1.8 crore research grant",
    date: "2026-10-15",
    category: "News",
    excerpt: "The three-year grant supports work on AI-driven crop disease detection for farmers in Odisha.",
    image: "/images/news-research.svg",
    body: [
      "The Centre for AI & Data Science has been awarded a ₹1.8 crore research grant to develop low-cost, smartphone-based crop disease detection for small farmers.",
      "The project, led by Dr. Priyanka Nayak, will run for three years and involve field trials in four districts of Odisha in partnership with the state agriculture department.",
      "Six research fellowships and twelve undergraduate internships will be offered under the project.",
    ],
  },
  {
    slug: "placement-drive-2026-record",
    title: "Class of 2026 sets placement record with 1,184 offers",
    date: "2026-09-30",
    category: "Achievement",
    excerpt: "92% of eligible students placed, with the highest package at ₹42 LPA.",
    image: "/images/news-placements.svg",
    body: [
      "The Training & Placement Cell has announced final placement figures for the class of 2026: 1,184 offers from 186 recruiters, with 92% of eligible students placed.",
      "The highest package was ₹42 LPA and the average package rose to ₹6.8 LPA, up from ₹6.4 LPA last year.",
      "Core engineering recruitment grew by 18%, driven by strong demand in electric vehicles, semiconductors and infrastructure.",
    ],
  },
  {
    slug: "industry-connect-conclave",
    title: "Industry Connect Conclave 2026 brings 40 companies to campus",
    date: "2026-12-18",
    category: "Event",
    excerpt: "Panel discussions, a product expo and on-the-spot internship interviews for pre-final year students.",
    image: "/images/news-conclave.svg",
    eventDetails: { venue: "Convention Centre, NIET", time: "18 December 2026, 10:00 AM – 5:00 PM" },
    body: [
      "The Industry Connect Conclave 2026 will host senior leaders from 40 companies across IT, core engineering, finance and consulting.",
      "The day includes panels on AI in manufacturing and careers in semiconductors, a student product expo and on-the-spot internship interviews for pre-final year students.",
      "Students must register through their department placement coordinators by 12 December.",
    ],
  },
];

export const newsCategories: NewsCategory[] = ["News", "Event", "Notice", "Achievement"];

export const sortedNews = [...news].sort((a, b) => b.date.localeCompare(a.date));
