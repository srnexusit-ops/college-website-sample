import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { news } from "@/data/news";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "about/", "academics/", "admissions/", "faculty/", "placements/", "campus-life/", "news/", "contact/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}/${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 })),
    ...news.map((n) => ({ url: `${site.url}/news/${n.slug}/`, lastModified: n.date, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
