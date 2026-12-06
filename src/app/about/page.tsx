import { history, vision, mission, principal, accreditations, leadership } from "@/data/about";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";

export const metadata = pageMetadata({ title: "About Us", path: "/about/", description: `History, vision, mission, accreditations and leadership of ${site.name}, ${site.address.city}.` });

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About NIET" title="Twenty-eight years of shaping engineers"
        intro={`Founded in ${site.established}, ${site.shortName} is affiliated to ${site.affiliation} and approved by AICTE.`} />

      <Section id="history">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our history" title="From 180 students to a 4,200-strong community" />
            <Reveal><img src="/images/about-campus.svg" alt="Main academic block of the Northbridge campus" width={1200} height={800} loading="lazy" className="rounded-2xl shadow-lg" /></Reveal>
          </div>
          <ol className="relative border-l-2 border-brand-100 pl-8">
            {history.map((h, i) => (
              <Reveal as="li" key={h.year} delay={i * 60} className="mb-8 last:mb-0">
                <span aria-hidden className="absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-4 border-white bg-gold-500 ring-2 ring-brand-100" />
                <p className="font-serif text-2xl font-semibold text-brand-700">{h.year}</p>
                <p className="mt-1 text-slate-700">{h.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="vision" tone="paper">
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal className="card p-8 sm:p-10">
            <p className="eyebrow">Vision</p>
            <p className="mt-4 font-serif text-2xl leading-relaxed text-brand-800">{vision}</p>
          </Reveal>
          <Reveal delay={100} className="card p-8 sm:p-10">
            <p className="eyebrow">Mission</p>
            <ul className="mt-4 space-y-3">
              {mission.map((m) => <li key={m} className="flex gap-3"><Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-emerald-700" />{m}</li>)}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section id="principal">
        <div className="grid items-start gap-10 lg:grid-cols-[18rem_1fr]">
          <Reveal className="text-center lg:text-left">
            <Avatar name={principal.name} size="h-48 w-48 text-5xl mx-auto lg:mx-0" />
            <p className="mt-5 font-serif text-xl font-semibold text-brand-800">{principal.name}</p>
            <p className="text-slate-600">{principal.title}</p>
            <p className="text-sm text-slate-600">{principal.qualification}</p>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">Principal&apos;s message</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">&ldquo;Engineering is ultimately about people.&rdquo;</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed">{principal.message.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
          </Reveal>
        </div>
      </Section>

      <Section id="accreditations" tone="paper">
        <SectionHeading eyebrow="Accreditations & rankings" title="Recognised for quality" center />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {accreditations.map((a, i) => (
            <Reveal as="li" key={a.name} delay={i * 50} className="card flex items-center gap-4 p-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-700 text-gold-400"><Icon name="award" className="h-7 w-7" /></span>
              <span><span className="block font-serif text-xl font-semibold text-brand-800">{a.name}</span><span className="text-sm text-slate-600">{a.detail}</span></span>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="leadership">
        <SectionHeading eyebrow="Leadership" title="The team behind NIET" center />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((l, i) => (
            <Reveal as="li" key={l.name} delay={i * 50} className="card flex items-center gap-4 p-6">
              <Avatar name={l.name} size="h-16 w-16 text-xl" />
              <span><span className="block font-semibold text-brand-800">{l.name}</span><span className="text-sm text-slate-600">{l.role}</span></span>
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
