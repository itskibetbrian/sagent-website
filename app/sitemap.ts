import type { MetadataRoute } from "next"
import { absoluteUrl, seoRoutes } from "@/lib/seo"
import { blogPosts } from "@/lib/blog-data"
import { helpArticles } from "@/lib/help-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const staticPages = seoRoutes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: now,
    changeFrequency: route.path === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: route.priority,
  }))

  const publicPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/blog"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: absoluteUrl("/contact"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/help"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/partners-hub"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ]

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  const helpPages: MetadataRoute.Sitemap = helpArticles.map((article) => ({
    url: absoluteUrl(`/help/${article.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }))

  return [
    ...staticPages,
    ...publicPages,
    ...blogPages,
    ...helpPages,
  ]
}
