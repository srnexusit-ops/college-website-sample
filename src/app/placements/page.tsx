import { placementStats as s, recruiters, placementCell } from "@/data/placements";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { PlacementChart } from "@/components/PlacementChart";

export const metadata = pageMetadata({ title: "Placements", path: "/placements/", description: `NIET placements ${s.year}: ${s.placedPercent}% placed, highest package ${s.highest}, average ${s.average}, ${s.recruiters} recruiters.` });

export default function PlacementsPage() {
  const cards = [
    { label: "Highest package", value: s.highest },
    { label: "Average package", value: s.average },
    { label: "Students placed", value: `${s.placedPercent}%` },
    { label: "Offers made", value: s.offers.toLocaleString("en-IN") },
  ];
  return (
    <>
      <PageHeader eyebrow={`Placements ${s.year}`} title="Careers that start on campus"
        intro={`${s.recruiters} recruiters visited NIET this year. Our Training & Placement Cell prepares students from the second year onwards.`} />

      <Section>
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={i * 60} className="card flex flex-col-reverse p-6">
              <dt className="mt-1 text-sm text-slate-600">{c.label}</dt>
              <dd className="font-serif text-3xl font-semibold text-brand-700 sm:text-4xl">{c.value}</dd>
            </Reveal>
          ))}
        </dl>
        <div className="mt-14 grid gap-10 lg:grid-cols-[3fr_2fr]">
          <Reveal className="card p-6 sm:p-8">
            <h2 className="text-2xl">Year-wise placement record</h2>
            <div className="mt-6"><PlacementChart /></div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-2xl">How we prepare you</h2>
            <ul className="mt-5 space-y-4">
              {[
                "Aptitude, coding and communication training from semester 3",
                "Mock interviews with alumni and HR professionals",
                "Mandatory 8-week industry internship before final year",
                "Certification tracks in cloud, data science, PLC and CAD",
                "Dedicated support for higher studies (GATE, GRE, CAT) and start-ups",
              ].map((t) => <li key={t} className="flex gap-3"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />{t}</li>)}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Top recruiters" title="Who hires our graduates" />
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {recruiters.map((r) => (
            <li key={r} className="card flex h-20 items-center justify-center px-4 text-center font-serif text-lg font-semibold text-slate-700">{r}</li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="card flex flex-col gap-6 bg-brand-50 p-8 sm:p-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">Recruiters & students</p>
            <h2 className="mt-2 text-2xl sm:text-3xl">Contact the Placement Cell</h2>
            <p className="mt-2 text-slate-700">{placementCell.head}, {placementCell.title}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${placementCell.email}`} className="btn btn-dark"><Icon name="mail" />{placementCell.email}</a>
            <a href={`tel:${placementCell.phone.replace(/\s/g, "")}`} className="btn btn-outline-dark"><Icon name="phone" />{placementCell.phone}</a>
          </div>
        </div>
      </Section>
    </>
  );
}
