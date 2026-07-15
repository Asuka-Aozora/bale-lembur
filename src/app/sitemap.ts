import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/tentang",
    "/harga",
    "/lokasi",
    "/galeri",
    "/progress",
    "/faq",
    "/kontak",
    "/privacy",
    "/tipe/45",
    "/tipe/60",
  ];

  return routes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));
}
