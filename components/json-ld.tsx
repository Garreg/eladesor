import { isLiveVenture, site, ventures } from "@/lib/site";

const data = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/mark.svg`,
  description: site.description,
  subOrganization: ventures.filter(isLiveVenture).map((venture) => ({
    "@type": "Organization",
    name: venture.name,
    url: venture.href,
  })),
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
