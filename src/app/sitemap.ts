import type { MetadataRoute } from "next";
import { SERVICE_PAGES, baseUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const main = [
    { url: baseUrl, changeFrequency: "weekly" as const, priority: 1 },
    { url: `${baseUrl}/services`, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${baseUrl}/quote`, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${baseUrl}/repair-status`, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${baseUrl}/privacy`, changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${baseUrl}/terms`, changeFrequency: "yearly" as const, priority: 0.3 },
    { url: `${baseUrl}/refund-policy`, changeFrequency: "yearly" as const, priority: 0.4 },
  ];
  const services = SERVICE_PAGES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...main, ...services];
}
