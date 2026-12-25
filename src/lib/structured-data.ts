import type { Project } from "@/data/types";
import { SITE_CONFIG } from "@/lib/site";

type JsonLdObject = Record<string, unknown>;

/** Schema.org Person + WebSite graph for the home page, helping Google build a knowledge panel. */
export function buildProfileJsonLd(siteUrl: string): JsonLdObject {
  const personId = `${siteUrl}/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: SITE_CONFIG.name,
        jobTitle: SITE_CONFIG.jobTitle,
        description: SITE_CONFIG.description,
        url: siteUrl,
        image: `${siteUrl}/profile.jpg`,
        email: `mailto:${SITE_CONFIG.email}`,
        address: { "@type": "PostalAddress", addressCountry: SITE_CONFIG.country },
        knowsAbout: SITE_CONFIG.skills,
        sameAs: [SITE_CONFIG.githubUrl, SITE_CONFIG.linkedInUrl, SITE_CONFIG.lynkUrl],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: SITE_CONFIG.name,
        description: SITE_CONFIG.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: SITE_CONFIG.title,
        mainEntity: { "@id": personId },
      },
    ],
  };
}

/** Schema.org ItemList of the portfolio projects for the /projects page. */
export function buildProjectsJsonLd(siteUrl: string, items: readonly Project[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Projects by ${SITE_CONFIG.name}`,
    url: `${siteUrl}/projects`,
    itemListElement: items.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.name,
        description: project.description,
        dateCreated: project.year,
        keywords: project.tech.join(", "),
        genre: project.category,
        creator: { "@id": `${siteUrl}/#person` },
        ...(project.links?.[0] ? { url: project.links[0].href } : {}),
        ...(project.image ? { image: `${siteUrl}${project.image}` } : {}),
      },
    })),
  };
}

/** Serializes JSON-LD safely for an inline <script>, so data cannot close the tag early. */
export function serializeJsonLd(data: JsonLdObject): string {
  return JSON.stringify(data).replaceAll("<", String.raw`\u003c`);
}
