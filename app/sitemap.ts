import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ["", 1],
    ["/devis", 1],
    ["/services", 0.8],
    ...services.map((s): [string, number] => [`/services/${s.slug}`, 0.8]),
    ["/about", 0.8],
    ["/mentions-legales", 0.2],
    ["/cgu", 0.2],
  ];
  return pages.map(([path, priority]) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: priority < 0.5 ? "yearly" : "monthly",
    priority,
  }));
}
