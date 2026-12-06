import { admissionSteps, importantDates, feeStructure, scholarships, faqs } from "@/data/admissions";
import { site } from "@/data/site";
import { pageMetadata, formatDate, inr } from "@/lib/seo";
import { PageHeader, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata = pageMetadata({ title: "Admissions 2027–28", path: "/admissions/", description: "How to apply to NIET Bhubaneswar: admission process, important dates, fee structure, scholarships and FAQs." });

const faqLd = {
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function AdmissionsPage() {
  const today = new Date().toISOString().slice(0, 10);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHeader eyebrow="Admissions 2027–28" title="Your journey to NIET starts here"
        intro="Five simple steps from application to orientation. Our admissions counsellors are available Monday to Saturday to help." />

      <Section id="process">
        <SectionHeading eyebrow="Step by step" title="Admission process" />
        <ol className="grid gap-6 md:grid-cols-5">
          {admissionSteps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 70} className="card relative p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 font-serif text-lg font-semibold text-gold-400" aria-hidden>{i + 1}</span>
              <h3 className="mt-4 text-lg"><span className="sr-only">Step {i + 1}: </span>{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section id="dates" tone="paper">
        <SectionHeading eyebrow="Timeline" title="Important dates" />
        <ol className="relative grid gap-0 md:grid-cols-6">
          {importantDates.map((d, i) => {
            const past = d.date < today;
            return (
              <Reveal as="li" key={d.label} delay={i * 60} className="relative border-l-2 border-brand-200 pb-8 pl-6 md:border-l-0 md:border-t-2 md:pl-0 md:pr-4 md:pt-6">
                <span aria-hidden className={`absolute -left-[9px] top-0 h-4 w-4 rounded-full md:-top-[9px] md:left-0 ${past ? "bg-slate-400" : "bg-gold-500"}`} />
                <time dateTime={d.date} className="font-serif text-xl font-semibold text-brand-700">{formatDate(d.date, { day: "numeric", month: "short" })}</time>
                <p className="text-xs text-slate-600">{new Date(d.date).getFullYear()}</p>
                <p className="mt-1 font-medium text-slate-800">{d.label}</p>
              </Reveal>
            );
          })}
        </ol>
      </Section>

      <Section id="fees">
        <SectionHeading eyebrow="Fees" title="Fee structure (per year)" intro="All amounts in Indian Rupees. Hostel fee includes accommodation and mess, and is optional." />
        <Reveal className="card overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <caption className="sr-only">Annual fee structure by programme</caption>
            <thead className="bg-brand-700 text-white">
              <tr>
                <th scope="col" className="px-5 py-3">Programme</th>
                <th scope="col" className="px-5 py-3 text-right">Tuition</th>
                <th scope="col" className="px-5 py-3 text-right">Development</th>
                <th scope="col" className="px-5 py-3 text-right">Academic total</th>
                <th scope="col" className="px-5 py-3 text-right">Hostel & mess</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {feeStructure.map((f) => (
                <tr key={f.programme} className="even:bg-paper">
                  <th scope="row" className="px-5 py-4 font-semibold text-slate-900">{f.programme}</th>
                  <td className="px-5 py-4 text-right tabular-nums">{inr(f.tuition)}</td>
                  <td className="px-5 py-4 text-right tabular-nums">{inr(f.development)}</td>
                  <td className="px-5 py-4 text-right font-semibold tabular-nums text-brand-800">{inr(f.tuition + f.development)}</td>
                  <td className="px-5 py-4 text-right tabular-nums">{inr(f.hostel)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <p className="mt-3 text-sm text-slate-600">A one-time admission fee of ₹10,000 and refundable caution deposit of ₹5,000 apply. Fees are subject to revision by the state fee committee.</p>
      </Section>

      <Section id="scholarships" tone="paper">
        <SectionHeading eyebrow="Financial support" title="Scholarships" intro="Over 1,100 students received scholarships worth ₹7.2 crore in 2025–26." />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {scholarships.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 50} className="card flex flex-col p-6">
              <h3 className="text-xl">{s.name}</h3>
              <p className="mt-2 flex-1 text-slate-600">{s.detail}</p>
              <p className="mt-4 inline-flex self-start rounded-full bg-gold-100 px-3 py-1 text-sm font-semibold text-gold-700">{s.amount}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="faq">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200">
              {faqs.map((f) => (
                <details key={f.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                    {f.q}
                    <Icon name="chevron" className="h-5 w-5 shrink-0 text-brand-700 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div id="enquiry" className="scroll-mt-28">
            <SectionHeading eyebrow="Enquire" title="Have a question? Ask us" />
            <div className="card p-6 sm:p-8">
              <EnquiryForm />
              <p className="mt-6 border-t border-slate-200 pt-4 text-sm text-slate-600">
                Prefer to talk? Call <a href={`tel:${site.admissionsPhone.replace(/\s/g, "")}`} className="font-medium text-brand-700 hover:underline">{site.admissionsPhone}</a> or email <a href={`mailto:${site.admissionsEmail}`} className="font-medium text-brand-700 hover:underline">{site.admissionsEmail}</a>.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
