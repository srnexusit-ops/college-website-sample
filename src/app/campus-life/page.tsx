import { facilities, clubs, gallery } from "@/data/campus";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Gallery } from "@/components/Gallery";

export const metadata = pageMetadata({ title: "Campus Life", path: "/campus-life/", description: "Library, labs, hostels, sports, clubs and student life on NIET's 62-acre campus in Bhubaneswar." });

export default function CampusLifePage() {
  const categories = [...new Set(clubs.map((c) => c.category))];
  return (
    <>
      <PageHeader eyebrow="Campus Life" title="Life beyond the classroom"
        intro="A 62-acre green residential campus with 40+ student clubs, a full sports complex and something happening every week." />

      <Section>
        <SectionHeading eyebrow="Facilities" title="Everything you need, on one campus" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f, i) => (
            <Reveal as="li" key={f.name} delay={(i % 3) * 70} className="card overflow-hidden">
              <img src={f.image} alt="" width={800} height={520} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
              <div className="p-6">
                <h3 className="text-xl">{f.name}</h3>
                <p className="mt-2 text-slate-600">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="paper">
        <SectionHeading eyebrow="Clubs & societies" title="Find your people" />
        {categories.map((cat) => (
          <div key={cat} className="mb-8 last:mb-0">
            <h3 className="mb-3 font-sans text-sm font-semibold uppercase tracking-wider text-slate-600">{cat}</h3>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {clubs.filter((c) => c.category === cat).map((c) => (
                <li key={c.name} className="card p-5">
                  <p className="font-serif text-lg font-semibold text-brand-800">{c.name}</p>
                  <p className="mt-1 text-sm text-slate-600">{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section>
        <SectionHeading eyebrow="Gallery" title="Moments from campus" intro="Select any photo to open a larger view. Use arrow keys to browse." />
        <Gallery images={gallery} />
      </Section>
    </>
  );
}
