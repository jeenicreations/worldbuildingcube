import type { MetadataRoute } from "next";
import { BRAND } from "@/data/worldbuilding";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/"],
    },
    sitemap: `${BRAND.domain}/sitemap.xml`,
  };
}
