import configPromise from '@payload-config'
import { getPayload } from 'payload'
import type { Footer, Header, Page, Post, SiteSetting } from '@/payload-types'

export { resolveMediaUrl } from './media'

export async function getPayloadClient() {
  return getPayload({ config: configPromise })
}

export async function getSiteGlobals(): Promise<{
  settings: SiteSetting | null
  header: Header | null
  footer: Footer | null
}> {
  try {
    const payload = await getPayloadClient()
    const [settings, header, footer] = await Promise.all([
      payload.findGlobal({ slug: 'site-settings', depth: 2 }),
      payload.findGlobal({ slug: 'header', depth: 1 }),
      payload.findGlobal({ slug: 'footer', depth: 1 }),
    ])
    return { settings, header, footer }
  } catch {
    return { settings: null, header: null, footer: null }
  }
}

export async function getPageBySlug(slug: string): Promise<Page | null> {
  try {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'pages',
      where: {
        slug: {
          equals: slug,
        },
      },
      depth: 2,
      limit: 1,
    })
    return res.docs[0] ?? null
  } catch {
    return null
  }
}

export async function getAllPageSlugs(): Promise<string[]> {
  try {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'pages',
      limit: 100,
      select: { slug: true },
    })
    return res.docs.map((doc) => doc.slug).filter(Boolean)
  } catch {
    return []
  }
}

export async function getPublishedPosts(category?: string): Promise<Post[]> {
  try {
    const payload = await getPayloadClient()
    const where: Record<string, unknown> = {
      status: {
        equals: 'published',
      },
    }
    if (category && category !== 'todas') {
      where.category = {
        equals: category,
      }
    }
    const res = await payload.find({
      collection: 'posts',
      where: where as never,
      sort: '-publishedAt',
      depth: 2,
      limit: 50,
    })
    return res.docs
  } catch {
    return []
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const payload = await getPayloadClient()
    const res = await payload.find({
      collection: 'posts',
      where: {
        and: [
          { slug: { equals: slug } },
          { status: { equals: 'published' } },
        ],
      },
      depth: 2,
      limit: 1,
    })
    return res.docs[0] ?? null
  } catch {
    return null
  }
}
