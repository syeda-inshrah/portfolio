import type { MetadataRoute } from "next";
import { nav } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    ...nav.map(({ id }) => ({ url: `${siteUrl}/${id}` })),
  ];
}
