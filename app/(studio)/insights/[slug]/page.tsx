import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/data/guides";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { agencyPath, guidesPath } from "@/data/search-content";
import { organizationId, pageMetadata, publicUrl } from "@/lib/seo";
import {
  ProseSection,
  StudioHero,
  StudioLinks,
} from "@/components/layout/StudioPage";
import JsonLd from "@/components/ui/JsonLd";

type GuideRoute = { params: Promise<{ slug: string }> };
const guidePath = (slug: string) => `${guidesPath}/${slug}`;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

async function getGuide(params: GuideRoute["params"]) {
  const { slug } = await params;
  const guide = guides.find((item) => item.slug === slug);
  const project = projects.find((item) => item.id === guide?.projectId);
  if (!guide || !project) notFound();
  return { guide, project };
}

export async function generateMetadata({ params }: GuideRoute) {
  const { guide, project } = await getGuide(params);
  return pageMetadata({
    title: `${guide.title} | HUGs Creative`,
    description: guide.description,
    path: guidePath(guide.slug),
    image: { url: project.image, alt: project.alt },
    article: true,
  });
}

export default async function GuidePage({ params }: GuideRoute) {
  const { guide, project } = await getGuide(params);
  const relatedGuides = guides.filter(
    (item) =>
      item.slug !== guide.slug && item.servicePath === guide.servicePath,
  );
  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.description,
          image: publicUrl(project.image),
          author: {
            "@type": "Organization",
            "@id": organizationId,
            name: site.name,
            url: site.website,
          },
          publisher: { "@id": organizationId },
          mainEntityOfPage: publicUrl(guidePath(guide.slug)),
        }}
      />
      <StudioHero
        title={guide.title}
        description={guide.description}
        project={project}
      >
        <p className="studio-byline">By HUGs Creative</p>
      </StudioHero>
      <div className="studio-body">
        <div className="studio-prose">
          {guide.sections.map((section) => (
            <ProseSection key={section.title} section={section} />
          ))}
          <section className="studio-case-note">
            <h2>From the portfolio</h2>
            <p>{guide.caseNote}</p>
            <Link href={`/work/${project.id}`}>
              See the {project.name} project
            </Link>
          </section>
        </div>
        <StudioLinks
          title="Explore further"
          links={[
            { href: guide.servicePath, label: guide.serviceLabel },
            { href: agencyPath, label: "Working with U.S. agencies" },
            ...relatedGuides.map((item) => ({
              href: guidePath(item.slug),
              label: item.title,
            })),
          ]}
        />
      </div>
    </article>
  );
}
