import { site } from "@/data/site";
import { organizationId, publicUrl } from "@/lib/seo";
import JsonLd from "./JsonLd";

export default function SiteIdentity() {
  const profiles = [site.instagram, site.vimeo].filter(Boolean);
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": organizationId,
        name: site.name,
        url: publicUrl("/"),
        logo: publicUrl("/hugs%20creative%20logo.png"),
        email: site.contactEmail,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Da Nang",
          addressCountry: "VN",
        },
        ...(profiles.length ? { sameAs: profiles } : {}),
      }}
    />
  );
}
