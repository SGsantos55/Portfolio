import type { Metadata } from "next";
import { site } from "@/data/site";
import { skills } from "@/data/skills";

// Indexing stays off until a real domain is configured on the production deployment.
export const isIndexable =
  Boolean(process.env.NEXT_PUBLIC_SITE_URL) &&
  process.env.VERCEL_ENV === "production";

export function absoluteUrl(path: string): string {
  return `${site.url}${path === "/" ? "" : path}`;
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title,
      description,
      locale: site.locale,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function personJsonLd() {
  const sameAs = [site.links.github, site.links.linkedin].filter(
    (l): l is string => Boolean(l),
  );
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    description: site.description,
    sameAs,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressCountry: "NP",
    },
    knowsAbout: skills.flatMap((c) =>
      c.items.filter((i) => i.verified).map((i) => i.name),
    ),
  };
}
