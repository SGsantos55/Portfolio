import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getDetailSlugs } from "@/lib/projects";
import { absoluteUrl, isIndexable } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexable) return [];
  return ["/", ...getDetailSlugs().map((s) => `/projects/${s}`)].map(
    (path) => ({ url: absoluteUrl(path), lastModified: site.updated }),
  );
}
