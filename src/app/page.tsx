import Link from "next/link";
import { site } from "@/data/site";
import { stats, highlights } from "@/data/stats";
import { sortedNews } from "@/data/news";
import { departments } from "@/data/departments";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { RecruiterStrip } from "@/components/home/RecruiterStrip";
import { NewsCard } from "@/components/NewsCard";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-900">
        <img src="/images/hero-campus.svg" alt="" width={1600} height={900} fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-900 via-brand-900/85 to-brand-900/30" />
        <div className="container-x py-24 sm:py-32 lg:py-40">
          <div className="max-w-2xl">
            <p className="eyebrow !text-gold-400">Est. {site.established} · NAAC &apos;A+&apos; · {site.address.city}</p>
            <h1 className="mt-4 text-4xl leading-[1.1] !text-white sm:text-6xl">{site.tagline}</h1>
            <p className="mt-6 text-lg leading-relaxed text-brand-100">
              {site.name} offers B.Tech, M.Tech, MBA and Ph.D. programmes on a 62-acre residential campus, affiliated to {site.affiliation}.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/admissions/" className="btn btn-primary text-base">Apply Now <Icon name="arrow" className="h-4 w-4" /></Link>
              <Link href="/academics/" className="btn btn-outline text-base">Explore Programs</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="container-x relative z-10 -mt-12"><Stats items={stats} /></div>

      {/* Highlights */}
      <Section>
        <SectionHeading eyebrow="Why Northbridge" title="An education built for what comes next"
          intro="For 28 years we've combined rigorous engineering fundamentals with real-world practice — so graduates leave ready to work, research or build." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 80} className="card p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><Icon name={h.icon} className="h-6 w-6" /></span>
              <h3 className="mt-5 text-xl">{h.title}</h3>
              <p className="mt-2 text-slate-600">{h.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Programmes teaser */}
      <Section tone="paper">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Academics" title="Six departments, one standard of excellence" />
          <Link href="/academics/" className="btn btn-outline-dark mb-10">All programmes</Link>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((d, i) => (
            <Reveal as="li" key={d.slug} delay={i * 60}>
              <Link href={`/academics/#${d.slug}`} className="card group flex h-full items-start gap-4 p-6 transition hover:border-brand-200 hover:shadow-md">
                <span className="rounded-lg bg-brand-700 px-2.5 py-1 text-sm font-bold text-gold-400">{d.short}</span>
                <span>
                  <span className="block font-serif text-lg font-semibold text-brand-800 group-hover:text-brand-500">{d.name}</span>
                  <span className="mt-1 block text-sm text-slate-600">{d.programs.map((p) => p.level).filter((v, j, a) => a.indexOf(v) === j).join(" · ")}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* News */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="News & Events" title="What's happening on campus" />
          <Link href="/news/" className="btn btn-outline-dark mb-10">View all</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {sortedNews.slice(0, 3).map((n, i) => <Reveal key={n.slug} delay={i * 80}><NewsCard item={n} /></Reveal>)}
        </div>
      </Section>

      {/* Testimonials */}
      <Section tone="dark">
        <SectionHeading eyebrow="Voices" title="What our community says" center light />
        <Testimonials />
      </Section>

      {/* Recruiters */}
      <Section tone="paper">
        <SectionHeading eyebrow="Placements" title="Our graduates work with leading recruiters" center
          intro="186 companies recruited from campus in 2026, with a 92% placement rate." />
        <RecruiterStrip />
        <div className="mt-10 text-center"><Link href="/placements/" className="btn btn-dark">See placement record</Link></div>
      </Section>

      {/* CTA */}
      <section className="bg-gold-500">
        <div className="container-x flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl">Admissions for 2027–28 are open</h2>
            <p className="mt-2 text-brand-900">Apply online in under 15 minutes. Scholarships of up to 100% tuition available.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admissions/" className="btn btn-dark">Start application</Link>
            <Link href="/contact/" className="btn border-2 border-brand-800 text-brand-900 hover:bg-brand-800 hover:text-white">Talk to a counsellor</Link>
          </div>
        </div>
      </section>
    </>
  );
}
