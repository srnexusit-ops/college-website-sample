import { pageMetadata } from "@/lib/seo";
import { PageHeader, Section } from "@/components/ui/Section";
import { FacultyGrid } from "@/components/FacultyGrid";

export const metadata = pageMetadata({ title: "Faculty", path: "/faculty/", description: "Meet the faculty of NIET Bhubaneswar — professors and researchers across CSE, ECE, EEE, Mechanical, Civil and Management." });

export default function FacultyPage() {
  return (
    <>
      <PageHeader eyebrow="Faculty" title="Learn from people who do the work"
        intro="260+ faculty members, 70% with doctorates, many from IITs, NITs and IISc. Filter by department below." />
      <Section><FacultyGrid /></Section>
    </>
  );
}
