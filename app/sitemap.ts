import type { MetadataRoute } from "next"
import { absoluteUrl, seoRoutes } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return seoRoutes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: route.path === "/" ? lastModified : new Date(),
    changeFrequency: route.path === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: route.priority,
  }))
}
