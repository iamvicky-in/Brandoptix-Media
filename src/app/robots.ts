import type { MetadataRoute } from "next";
import { getSiteContent } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  let baseUrl = "https://media.brandoptix.in";
  try {
    const content = await getSiteContent();
    baseUrl = (content.seo?.siteUrl || baseUrl).replace(/\/+$/, "");
  } catch {
    // use default
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
