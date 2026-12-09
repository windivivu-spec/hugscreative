import { notFound } from "next/navigation";
import { servicePages } from "@/data/search-content";
import { StudioService, serviceMetadata } from "@/components/layout/StudioPage";

type ServiceRoute = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map(({ path }) => ({
    slug: path.slice("/services/".length),
  }));
}

async function getPage(params: ServiceRoute["params"]) {
  const { slug } = await params;
  const page = servicePages.find(({ path }) => path === `/services/${slug}`);
  if (!page) notFound();
  return page;
}

export async function generateMetadata({ params }: ServiceRoute) {
  return serviceMetadata(await getPage(params));
}

export default async function ServicePage({ params }: ServiceRoute) {
  return <StudioService page={await getPage(params)} />;
}
