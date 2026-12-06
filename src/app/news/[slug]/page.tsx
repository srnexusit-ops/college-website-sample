import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { news, sortedNews } from "@/data/news";
import { site } from "@/data/site";
import { formatDate, pageMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { NewsCard } from "@/components/NewsCard";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);
  if (!item) return {};
  return pageMetadata({ title: item.title, description: item.excerpt, path: `/news/${item.slug}/` });
}

export default async function NewsDetail({ params }: Props) {
  const { slug } = await params;
  const item = news.find((n) => n.slug === slug);
  if (!item) notFound();

  const ld = item.eventDetails
    ? { "@context": "https://schema.org", "@type": "Event", name: item.title, description: item.excerpt, startDate: item.date,
        location: { "@type": "Place", name: item.eventDetails.venue, address: `${site.address.city}, ${site.address.region}` }, organizer: { "@type": "CollegeOrUniversity", name: site.name, url: site.url } }
    : { "@context": "https://schema.org", "@type": "NewsArticle", headline: item.title, datePublished: item.date, image: `${site.url}${item.image}`,
        publisher: { "@type": "CollegeOrUniversity", name: site.name } };

  const related = sortedNews.filter((n) => n.slug !== slug).slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <article>
        <header className="bg-brand-800 py-14 text-white">
          <div className="container-x max-w-4xl">
            <nav aria-label="Breadcrumb" className="text-sm text-brand-100">
              <ol className="flex gap-2"><li><Link href="/" className="hover:underline">Home</Link> /</li><li><Link href="/news/" className="hover:underline">News & Events</Link> /</li><li aria-current="page" className="truncate">{item.category}</li></ol>
            </nav>
            <h1 className="mt-4 text-3xl !text-white sm:text-5xl">{item.title}</h1>
            <p className="mt-4 flex flex-wrap items-center gap-4 text-brand-100">
              <span className="rounded-full bg-gold-500 px-3 py-0.5 text-xs font-semibold text-brand-900">{item.category}</span>
              <time dateTime={item.date}>{formatDate(item.date, { day: "numeric", month: "long", year: "numeric" })}</time>
            </p>
          </div>
        </header>
        <div className="container-x max-w-4xl py-12">
          <img src={item.image} alt="" width={800} height={450} className="w-full rounded-2xl" />
          {item.eventDetails && (
            <dl className="mt-8 grid gap-4 rounded-2xl bg-gold-100 p-6 sm:grid-cols-2">
              <div className="flex gap-3"><Icon name="calendar" className="h-5 w-5 text-gold-700" /><div><dt className="text-sm text-slate-700">When</dt><dd className="font-semibold text-slate-900">{item.eventDetails.time}</dd></div></div>
              <div className="flex gap-3"><Icon name="pin" className="h-5 w-5 text-gold-700" /><div><dt className="text-sm text-slate-700">Where</dt><dd className="font-semibold text-slate-900">{item.eventDetails.venue}</dd></div></div>
            </dl>
          )}
          <div className="mt-8 space-y-5 text-lg leading-relaxed">{item.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
          <Link href="/news/" className="mt-10 inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline"><Icon name="left" className="h-4 w-4" />All news & events</Link>
        </div>
      </article>
      <Section tone="paper">
        <h2 className="mb-8 text-2xl">More from campus</h2>
        <ul className="grid gap-6 md:grid-cols-3">{related.map((n) => <li key={n.slug}><NewsCard item={n} /></li>)}</ul>
      </Section>
    </>
  );
}
