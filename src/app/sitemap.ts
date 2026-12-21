import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://sewalegalsolutions.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/advocates/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/practice/", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/court-links/", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/contact/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/legal/", priority: 0.5, changeFrequency: "yearly" as const },
  ];

  const lastModified = new Date("2026-12-21");

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
