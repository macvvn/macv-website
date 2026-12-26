import type { MetadataRoute } from "next"
import { pages, serviceHref, services } from "@/lib/content"
import { siteUrl } from "@/lib/site"
import { blogHref, getPosts } from "@/lib/blog"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    ...services.map((s) => ({ url: `${siteUrl}${serviceHref(s)}`, priority: s.parent ? 0.8 : 0.9 })),
    ...Object.values(pages).map((p) => ({ url: `${siteUrl}${p.href}`, priority: 0.6 })),
    ...getPosts().map((p) => ({ url: `${siteUrl}${blogHref(p.slug)}`, lastModified: p.date, priority: 0.7 })),
  ]
}
