import { agencyPage } from "@/data/search-content";
import { StudioService, serviceMetadata } from "@/components/layout/StudioPage";

export const metadata = serviceMetadata(agencyPage);

export default function AgencyPage() {
  return <StudioService page={agencyPage} />;
}
