import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  agencyPath,
  type Section,
  type ServicePage,
} from "@/data/search-content";
import { projects, type Project } from "@/data/projects";
import CaseStudyContact from "@/components/ui/CaseStudyContact";
import { Arrow } from "@/components/ui/Icons";
import JsonLd from "@/components/ui/JsonLd";
import { organizationId, pageMetadata, publicUrl } from "@/lib/seo";

export function StudioHero({
  title,
  description,
  project,
  children,
}: {
  title: string;
  description: string;
  project?: Project;
  children?: ReactNode;
}) {
  return (
    <header className={project ? "studio-hero studio-hero-art" : "studio-hero"}>
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
      </div>
      {project && (
        <figure
          className={
            project.galleryFit === "contain" &&
            project.imageAspectRatio &&
            project.imageAspectRatio < 1
              ? "studio-figure studio-figure-portrait"
              : "studio-figure"
          }
        >
          <div className="studio-image">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              preload
              sizes="(max-width: 800px) 92vw, 44vw"
            />
          </div>
          <figcaption>
            <Link href={`/work/${project.id}`}>
              {project.name} <Arrow />
            </Link>
          </figcaption>
        </figure>
      )}
    </header>
  );
}

export function ProseSection({ section }: { section: Section }) {
  return (
    <section>
      <h2>{section.title}</h2>
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {section.checklist && (
        <ul>
          {section.checklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function StudioLinks({
  title,
  links,
}: {
  title: string;
  links: ServicePage["links"];
}) {
  return (
    <section className="studio-links">
      <h2>{title}</h2>
      <ul>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href}>
              {label} <Arrow />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function serviceMetadata(page: ServicePage) {
  const project = projects.find((item) => item.id === page.projectIds[0]);
  return pageMetadata({
    path: page.path,
    title: `${page.title} | HUGs Creative`,
    description: page.description,
    image: project && { url: project.image, alt: project.alt },
  });
}

export function StudioService({ page }: { page: ServicePage }) {
  const selected = page.projectIds.flatMap((id) =>
    projects.filter((project) => project.id === id),
  );
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: page.title,
          description: page.description,
          provider: { "@id": organizationId },
          url: publicUrl(page.path),
          ...(page.path === agencyPath
            ? { areaServed: { "@type": "Country", name: "United States" } }
            : {}),
        }}
      />
      <StudioHero
        title={page.title}
        description={page.description}
        project={selected[0]}
      >
        <CaseStudyContact service={page.service} label="Send a project brief" />
      </StudioHero>
      <div className="studio-body">
        <div className="studio-prose">
          {page.sections.map((section) => (
            <ProseSection key={section.title} section={section} />
          ))}
        </div>
        <StudioLinks title="Explore further" links={page.links} />
      </div>
      <section className="studio-work">
        <h2>Selected projects</h2>
        <div className="studio-work-grid">
          {selected.map((project) => (
            <Link key={project.id} href={`/work/${project.id}`}>
              <div className="studio-image">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1000px) 44vw, 28vw"
                />
              </div>
              <h3>
                {project.name} <Arrow />
              </h3>
              <p>{project.direction}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="studio-cta">
        <h2>Tell us what you’re making.</h2>
        <CaseStudyContact service={page.service} label="Send a project brief" />
      </section>
    </>
  );
}
