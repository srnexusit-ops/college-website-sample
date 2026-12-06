import { pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/ui/Section";
import { NewsList } from "@/components/NewsList";

export const metadata = pageMetadata({ title: "News & Events", path: "/news/", description: "Latest news, events, notices and achievements from NIET Bhubaneswar." });

export default function NewsPage() {
  return (
    <>
      <PageHeader eyebrow="News & Events" title="The latest from campus" intro="Announcements, upcoming events, examination notices and student achievements." />
      <Section><NewsList /></Section>
    </>
  );
}
