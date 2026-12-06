import Link from "next/link";
import { departments } from "@/data/departments";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export const metadata = pageMetadata({ title: "Academics — Departments & Programmes", path: "/academics/", description: "B.Tech, M.Tech, MBA and Ph.D. programmes at NIET Bhubaneswar: duration, eligibility, intake and syllabus." });

const levelTone = { UG: "bg-brand-50 text-brand-800", PG: "bg-gold-100 text-gold-700", PhD: "bg-emerald-50 text-emerald-800" };

export default function AcademicsPage() {
  return (
    <>
      <PageHeader eyebrow="Academics" title="Departments & programmes"
        intro="Outcome-based curricula, a compulsory industry internship and electives you can tailor to your career goals." />

      <nav aria-label="Departments" className="sticky top-20 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <ul className="container-x flex gap-2 overflow-x-auto py-3">
          {departments.map((d) => (
            <li key={d.slug}><a href={`#${d.slug}`} className="block whitespace-nowrap rounded-full border border-slate-300 px-4 py-1.5 text-sm font-medium hover:border-brand-700 hover:text-brand-700">{d.short}</a></li>
          ))}
        </ul>
      </nav>

      {departments.map((d, i) => (
        <Section key={d.slug} id={d.slug} tone={i % 2 ? "paper" : "white"} className="!py-14">
          <Reveal>
            <p className="eyebrow">Department of</p>
            <h2 className="mt-1 text-3xl">{d.name}</h2>
            <p className="mt-3 max-w-3xl text-lg text-slate-600">{d.summary}</p>
          </Reveal>
          <Reveal delay={80} className="card mt-8 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <caption className="sr-only">Programmes offered by the {d.name} department</caption>
              <thead className="bg-brand-50 text-brand-800">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Programme</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Level</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Duration</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Eligibility</th>
                  <th scope="col" className="px-5 py-3 text-right font-semibold">Intake</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Syllabus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {d.programs.map((p) => (
                  <tr key={p.name} className="align-top">
                    <th scope="row" className="px-5 py-4 font-semibold text-slate-900">{p.name}</th>
                    <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${levelTone[p.level]}`}>{p.level}</span></td>
                    <td className="whitespace-nowrap px-5 py-4">{p.duration}</td>
                    <td className="max-w-sm px-5 py-4 text-slate-600">{p.eligibility}</td>
                    <td className="px-5 py-4 text-right font-medium tabular-nums">{p.intake}</td>
                    <td className="px-5 py-4">
                      {p.syllabus ? (
                        <a href={p.syllabus} download className="inline-flex items-center gap-1 font-medium text-brand-700 underline-offset-2 hover:underline">
                          <Icon name="download" className="h-4 w-4" />PDF<span className="sr-only"> syllabus for {p.name}</span>
                        </a>
                      ) : <span className="text-slate-600">On request</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <p className="mt-4 text-sm"><Link href={`/faculty/?dept=${d.short}`} className="font-medium text-brand-700 hover:underline">Meet the {d.short} faculty →</Link></p>
        </Section>
      ))}
    </>
  );
}
