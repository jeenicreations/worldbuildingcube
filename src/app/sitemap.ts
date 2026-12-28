import type { MetadataRoute } from "next";
import { BRAND, PORTFOLIO_PROJECTS } from "@/data/worldbuilding";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/software-development",
    "/app-development",
    "/website-development",
    "/ecommerce-development",
    "/seo",
    "/digital-marketing",
    "/google-business-profile",
    "/crm-automation",
    "/portfolio",
    "/industries",
    "/build-your-business",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: `${BRAND.domain}${route}`,
      lastModified: now,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : route === "/build-your-business" ? 0.95 : 0.8,
    })),
    ...PORTFOLIO_PROJECTS.map((project) => ({
      url: `${BRAND.domain}/portfolio/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
