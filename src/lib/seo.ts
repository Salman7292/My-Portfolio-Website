import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import type { Publication, Project } from "@/types";

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
}: {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const fullTitle = title
    ? `${title} | ${SITE_CONFIG.name}`
    : `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`;
  const desc = description || SITE_CONFIG.tagline;
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${path}`;
  const ogImageUrl = `${SITE_CONFIG.siteUrl}${SITE_CONFIG.ogImage}`;

  return {
    title: fullTitle,
    description: desc,
    keywords: [...SITE_CONFIG.keywords, ...keywords],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.name} — ${SITE_CONFIG.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [ogImageUrl],
    },
  };
}

export function buildPersonSchema() {
  const sameAs = [
    SITE_CONFIG.social.github,
    SITE_CONFIG.social.linkedin,
    SITE_CONFIG.social.kaggle,
    SITE_CONFIG.social.googleScholar,
    SITE_CONFIG.social.orcid,
    SITE_CONFIG.social.researchGate,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    jobTitle: "AI Researcher",
    description: SITE_CONFIG.tagline,
    email: `mailto:${SITE_CONFIG.email}`,
    url: SITE_CONFIG.siteUrl,
    image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.profileImage}`,
    affiliation: {
      "@type": "Organization",
      name: SITE_CONFIG.affiliation,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: SITE_CONFIG.almaMater,
    },
    sameAs,
  };
}

export function buildScholarlyArticleSchema(pub: Publication) {
  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: pub.title,
    author: pub.authors.map((name) => ({
      "@type": "Person",
      name,
    })),
    datePublished: String(pub.year),
    isPartOf: {
      "@type": "PublicationIssue",
      name: pub.venue,
    },
    ...(pub.publisher ? { publisher: { "@type": "Organization", name: pub.publisher } } : {}),
    ...(pub.doi ? { identifier: pub.doi, url: pub.doi } : {}),
  };
}

export function buildSoftwareSourceCodeSchema(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.shortDescription,
    programmingLanguage: project.technologies,
    ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
    author: {
      "@type": "Person",
      name: SITE_CONFIG.name,
    },
  };
}
