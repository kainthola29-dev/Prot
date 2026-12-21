import { MetadataRoute } from "next";
import { getContent } from "@/lib/content";

const MONTH_MAP: Record<string, string> = {
  jan: "01", feb: "02", mar: "03", apr: "04", may: "05", jun: "06",
  jul: "07", aug: "08", sep: "09", oct: "10", nov: "11", dec: "12",
};

function parseArticleLastMod(dateStr?: string): Date {
  if (!dateStr) return new Date("2026-10-01");
  const trimmed = dateStr.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return new Date(trimmed);
  }
  const parts = trimmed.split(/\s+/);
  if (parts.length === 2) {
    const m = MONTH_MAP[parts[0].toLowerCase().slice(0, 3)] || "01";
    const y = parts[1];
    if (/^\d{4}$/.test(y)) {
      return new Date(`${y}-${m}-01`);
    }
  }
  return new Date("2026-10-01");
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://deepanshu.kainthola.com";
  const content = getContent();
  const siteLastUpdated = new Date("2026-12-22");

  const staticRoutes = [
    "",
    "/about",
    "/portfolio",
    "/case-studies",
    "/insights",
    "/resume",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: siteLastUpdated,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const expertiseRoutes = content.services.map((service) => ({
    url: `${baseUrl}/expertise/${service.slug}`,
    lastModified: siteLastUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const projectRoutes = content.projects.map((project) => ({
    url: `${baseUrl}/portfolio/${project.slug}`,
    lastModified: siteLastUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const caseStudyRoutes = content.caseStudies.map((cs) => ({
    url: `${baseUrl}/case-studies/${cs.slug}`,
    lastModified: siteLastUpdated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const articleRoutes = content.articles.map((art) => ({
    url: `${baseUrl}/insights/${art.slug}`,
    lastModified: parseArticleLastMod(art.date),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...expertiseRoutes, ...projectRoutes, ...caseStudyRoutes, ...articleRoutes];
}
