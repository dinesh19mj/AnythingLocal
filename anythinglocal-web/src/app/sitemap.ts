import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import {
  MOCK_BUSINESSES,
  MOCK_CATEGORIES,
  MOCK_JOBS,
  MOCK_WORKERS,
} from "@/services/mock-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url;
  const staticRoutes = [
    "",
    "/services",
    "/workers",
    "/businesses",
    "/jobs",
    "/categories",
    "/requirements/new",
    "/subscriptions",
    "/about",
    "/contact",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const categoryRoutes = MOCK_CATEGORIES.map((c) => ({
    url: `${base}/categories/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const workerRoutes = MOCK_WORKERS.map((w) => ({
    url: `${base}/workers/${w.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const businessRoutes = MOCK_BUSINESSES.map((b) => ({
    url: `${base}/businesses/${b.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const jobRoutes = MOCK_JOBS.map((j) => ({
    url: `${base}/jobs/${j.slug}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...workerRoutes,
    ...businessRoutes,
    ...jobRoutes,
  ];
}
