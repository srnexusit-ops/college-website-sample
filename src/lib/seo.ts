import type { Metadata } from "next";
import { site } from "@/data/site";

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = new URL(path, site.url).toString();
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | ${site.shortName}`, description, url, siteName: site.name, type: "website", images: ["/images/og-image.svg"] },
    twitter: { card: "summary_large_image", title: `${title} | ${site.shortName}`, description },
  };
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", opts);
}

export const inr = (n: number) => "₹ " + n.toLocaleString("en-IN");
