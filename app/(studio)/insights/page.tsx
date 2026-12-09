import Link from "next/link";
import { guides } from "@/data/guides";
import { guidesPath } from "@/data/search-content";
import { pageMetadata } from "@/lib/seo";
import { StudioHero } from "@/components/layout/StudioPage";
import { Arrow } from "@/components/ui/Icons";

const description =
  "Practical guides on briefing motion graphics, planning video deliverables, and designing campaign visuals, with examples from the HUGs Creative portfolio.";

export const metadata = pageMetadata({
  title: "Production & campaign design insights | HUGs Creative",
  description,
  path: guidesPath,
});

export default function InsightsPage() {
  return (
    <>
      <StudioHero title="Insights" description={description} />
      <ul className="studio-guide-list">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <h2>
              <Link href={`${guidesPath}/${guide.slug}`}>
                {guide.title} <Arrow />
              </Link>
            </h2>
            <p>{guide.description}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
