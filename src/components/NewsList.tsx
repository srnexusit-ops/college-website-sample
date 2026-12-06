"use client";
import { useState } from "react";
import { sortedNews, newsCategories } from "@/data/news";
import { NewsCard } from "@/components/NewsCard";

export function NewsList() {
  const [cat, setCat] = useState<string>("All");
  const list = cat === "All" ? sortedNews : sortedNews.filter((n) => n.category === cat);
  return (
    <>
      <div role="group" aria-label="Filter by category" className="mb-8 flex flex-wrap gap-2">
        {["All", ...newsCategories].map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${cat === c ? "border-brand-700 bg-brand-700 text-white" : "border-slate-300 text-slate-700 hover:border-brand-700 hover:text-brand-700"}`}>
            {c === "All" ? "All" : `${c}s`}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{list.length} items shown</p>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((n) => <li key={n.slug}><NewsCard item={n} /></li>)}
      </ul>
    </>
  );
}
