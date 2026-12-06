import Link from "next/link";
import type { NewsItem } from "@/data/news";
import { formatDate } from "@/lib/seo";
import { Icon } from "@/components/ui/Icon";

const tone: Record<string, string> = {
  News: "bg-brand-50 text-brand-800", Event: "bg-gold-100 text-gold-700",
  Notice: "bg-rose-50 text-rose-800", Achievement: "bg-emerald-50 text-emerald-800",
};

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
      <img src={item.image} alt="" width={800} height={450} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-sm">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone[item.category]}`}>{item.category}</span>
          <time dateTime={item.date} className="flex items-center gap-1 text-slate-600"><Icon name="calendar" className="h-4 w-4" />{formatDate(item.date)}</time>
        </div>
        <h3 className="mt-3 text-xl leading-snug">
          <Link href={`/news/${item.slug}/`} className="after:absolute after:inset-0 group-hover:text-brand-500">{item.title}</Link>
        </h3>
        <p className="mt-2 flex-1 text-slate-600">{item.excerpt}</p>
        <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-brand-700" aria-hidden>Read more <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" /></span>
      </div>
    </article>
  );
}
