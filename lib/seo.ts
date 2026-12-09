import type { Metadata } from "next";
import { site } from "@/data/site";

export const siteUrl = new URL(site.website);
export const siteIndexed = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : process.env.SITE_PUBLISHED === "true";

export function publicUrl(path: string) {
  return new URL(path, siteUrl).href;
}

export function searchRobots(index = siteIndexed): Metadata["robots"] {
  return index
    ? { index: true, follow: true, "max-image-preview": "large" }
    : { index: false, follow: false };
}

export function pageMetadata({
  title,
  description,
  path,
  image,
  article = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
  article?: boolean;
}): Metadata {
  const socialImage = image ?? {
    url: "/social-card-hero-v3.png",
    alt: "HUGs Creative",
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      type: article ? "article" : "website",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}

export const organizationId = publicUrl("/#organization");
