import type { MetadataRoute } from "next";
import { audiences, caseStudies, featured } from "@/content";
import { siteUrl } from "@/content/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const work = [...caseStudies, ...featured].map((c) => `/work/${c.slug}`);
  return ["", ...audiences.map((a) => `/${a.slug}`), "/work", ...work].map((path) => ({ url: `${siteUrl}${path}` }));
}
