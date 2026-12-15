import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://avalonia-ava2lon.vercel.app/sitemap.xml",
  };
}
