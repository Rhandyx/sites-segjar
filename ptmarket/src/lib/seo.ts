import type { Metadata } from 'next'
import type { Media, SiteSetting } from '@/payload-types'
import { resolveMediaUrl } from './payload'

export function buildMetadata({
  title,
  description,
  path = '/',
  ogImage,
  noIndex = false,
  settings,
}: {
  title?: string | null
  description?: string | null
  path?: string
  ogImage?: number | Media | null
  noIndex?: boolean | null
  settings?: SiteSetting | null
}): Metadata {
  const siteName = settings?.siteName || 'ptmarket.pt'
  const resolvedTitle = title
    ? title.includes(siteName)
      ? title
      : `${title} | ${siteName}`
    : `${siteName} — Plataforma Portuguesa de Comércio Local e Marketplaces Municipais`
  const resolvedDescription =
    description ||
    settings?.tagline ||
    'O comércio local do seu concelho na montra de todo o país. Site próprio da autarquia, montra nacional lojaportugal.pt, pagamento direto para a conta do lojista e faturação certificada AT.'

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
  const resolvedMedia = resolveMediaUrl(ogImage)

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: {
      canonical: `${siteUrl}${path === '/' ? '' : path}`,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: `${siteUrl}${path === '/' ? '' : path}`,
      siteName,
      locale: 'pt_PT',
      type: 'website',
      ...(resolvedMedia ? { images: [{ url: resolvedMedia.url, alt: resolvedMedia.alt }] } : {}),
    },
  }
}
