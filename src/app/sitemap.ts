import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/caseStudies";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://aitanzil.me";
  const routes = [
    "",
    "/cv",
    ...caseStudies.map((study) => `/work/${study.slug}`),
  ];

  return routes.map((route) => ({
    url: `${base}${route}${route ? "/" : "/"}`,
    lastModified: "2026-12-01",
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
