import { MetadataRoute } from "next";
import { cafeConfig } from "@/data/cafe";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${cafeConfig.seo.siteUrl}/sitemap.xml`,
  };
}
