import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { agencyPath, guidesPath, servicePages } from "@/data/search-content";
import { guides } from "@/data/guides";
import { publicUrl, siteIndexed } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteIndexed) return [];
  return [
    "/",
    "/work",
    "/work/archive",
    "/work/social-media",
    "/faq",
    agencyPath,
    guidesPath,
    ...servicePages.map(({ path }) => path),
    ...guides.map(({ slug }) => `${guidesPath}/${slug}`),
    ...projects
      .filter(({ contentStatus }) => contentStatus !== "draft")
      .map(({ id }) => `/work/${id}`),
  ].map((path) => ({ url: publicUrl(path) }));
}
