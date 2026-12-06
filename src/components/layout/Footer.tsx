import Link from "next/link";
import { site } from "@/data/site";
import { Icon, SocialIcon } from "@/components/ui/Icon";

const quickLinks = [
  { label: "About NIET", href: "/about/" }, { label: "Departments", href: "/academics/" },
  { label: "Admissions", href: "/admissions/" }, { label: "Fee Structure", href: "/admissions/#fees" },
  { label: "Faculty", href: "/faculty/" }, { label: "Placements", href: "/placements/" },
];
const moreLinks = [
  { label: "Campus Life", href: "/campus-life/" }, { label: "News & Events", href: "/news/" },
  { label: "Scholarships", href: "/admissions/#scholarships" }, { label: "Contact Us", href: "/contact/" },
];

export function Footer() {
  const a = site.address;
  return (
    <footer className="bg-brand-900 text-brand-100">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-xl font-semibold text-white">{site.name}</p>
          <p className="mt-3 text-sm leading-relaxed">Est. {site.established} · Affiliated to {site.affiliation} · {site.approvals}. NAAC &apos;A+&apos; accredited.</p>
          <ul className="mt-5 flex gap-3" aria-label="Social media">
            {Object.entries(site.social).map(([k, href]) => (
              <li key={k}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${site.shortName} on ${k === "x" ? "X (Twitter)" : k[0].toUpperCase() + k.slice(1)}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-gold-500 hover:text-brand-900">
                  <SocialIcon name={k} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Quick links">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider !text-white">Quick links</h2>
          <ul className="mt-4 space-y-2 text-sm">{quickLinks.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-gold-400 hover:underline">{l.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Explore">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider !text-white">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">{moreLinks.map((l) => <li key={l.href}><Link href={l.href} className="hover:text-gold-400 hover:underline">{l.label}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wider !text-white">Contact</h2>
          <address className="mt-4 space-y-3 text-sm not-italic">
            <p className="flex gap-2"><Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />{a.street}, {a.city}, {a.region} {a.postalCode}</p>
            <p className="flex gap-2"><Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /><a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-gold-400">{site.phone}</a></p>
            <p className="flex gap-2"><Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /><a href={`mailto:${site.email}`} className="hover:text-gold-400">{site.email}</a></p>
            <p className="flex gap-2"><Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />{site.officeHours}</p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p><a href="/sitemap.xml" className="hover:underline">Sitemap</a> · <Link href="/contact/" className="hover:underline">Grievance Redressal</Link></p>
        </div>
      </div>
    </footer>
  );
}
