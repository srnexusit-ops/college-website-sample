import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/ui/Section";
import { Icon, SocialIcon } from "@/components/ui/Icon";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = pageMetadata({ title: "Contact Us", path: "/contact/", description: `Contact ${site.name}: address, phone, email, map and enquiry form.` });

export default function ContactPage() {
  const a = site.address;
  const items = [
    { icon: "pin", label: "Address", value: `${a.street}, ${a.city}, ${a.region} ${a.postalCode}, ${a.country}` },
    { icon: "phone", label: "General enquiries", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: "phone", label: "Admissions helpline", value: site.admissionsPhone, href: `tel:${site.admissionsPhone.replace(/\s/g, "")}` },
    { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: "clock", label: "Office hours", value: site.officeHours },
  ];
  return (
    <>
      <PageHeader eyebrow="Contact" title="We'd love to hear from you" intro="Questions about admissions, academics, placements or a campus visit — reach out and the right team will respond." />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="text-2xl">Get in touch</h2>
            <ul className="mt-6 space-y-5">
              {items.map((it) => (
                <li key={it.label} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700"><Icon name={it.icon} /></span>
                  <span>
                    <span className="block text-sm text-slate-600">{it.label}</span>
                    {it.href ? <a href={it.href} className="font-medium text-slate-900 hover:text-brand-700 hover:underline">{it.value}</a> : <span className="font-medium text-slate-900">{it.value}</span>}
                  </span>
                </li>
              ))}
            </ul>
            <ul className="mt-8 flex gap-3" aria-label="Social media">
              {Object.entries(site.social).map(([k, href]) => (
                <li key={k}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${site.shortName} on ${k === "x" ? "X (Twitter)" : k}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-700 text-white hover:bg-gold-500 hover:text-brand-900"><SocialIcon name={k} /></a></li>
              ))}
            </ul>
          </div>
          <div className="card p-6 sm:p-8">
            <h2 className="text-2xl">Send us a message</h2>
            <p className="mb-6 mt-1 text-sm text-slate-600">Fields marked * are required.</p>
            <ContactForm />
          </div>
        </div>
      </Section>
      <section aria-label="Map">
        <iframe src={site.mapEmbedUrl} title={`Map showing the location of ${site.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          className="block h-[420px] w-full border-0 grayscale-[30%]" />
      </section>
    </>
  );
}
