import type { MetadataRoute } from 'next'
import { getAllPageSlugs, getPublishedPosts } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
  const [pageSlugs, posts] = await Promise.all([
    getAllPageSlugs(),
    getPublishedPosts(),
  ])

  const pagesEntries: MetadataRoute.Sitemap = pageSlugs.map((slug) => ({
    url: slug === 'home' ? siteUrl : `${siteUrl}/${slug}`,
    changeFrequency: 'weekly',
    priority: slug === 'home' ? 1 : 0.8,
  }))

  const postsEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteUrl}/noticias/${post.slug}`,
    lastModified: post.updatedAt || post.publishedAt,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [
    ...pagesEntries,
    {
      url: `${siteUrl}/noticias`,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...postsEntries,
  ]
}
