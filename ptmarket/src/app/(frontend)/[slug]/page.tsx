import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { getPageBySlug, getSiteGlobals } from '@/lib/payload'
import { buildMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const [{ settings }, page] = await Promise.all([
    getSiteGlobals(),
    getPageBySlug(slug),
  ])

  if (!page) {
    return buildMetadata({
      title: 'Página não encontrada',
      path: `/${slug}`,
      settings,
    })
  }

  return buildMetadata({
    title: page.seo?.metaTitle || page.title,
    description: page.seo?.metaDescription,
    ogImage: page.seo?.ogImage,
    noIndex: page.seo?.noIndex,
    path: `/${slug}`,
    settings,
  })
}

export default async function CmsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (slug === 'home') {
    notFound()
  }

  const page = await getPageBySlug(slug)
  if (!page) {
    notFound()
  }

  return <RenderBlocks blocks={page.layout} />
}
