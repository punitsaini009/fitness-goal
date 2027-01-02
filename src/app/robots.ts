import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/owner-login", "/owner-dashboard", "/api/owner/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
