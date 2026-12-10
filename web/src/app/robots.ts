import type { MetadataRoute } from "next";
import { searchUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/checkout/", "/encomenda/"] }],
    sitemap: searchUrl("/sitemap.xml"),
  };
}
