import type { Media } from '@/payload-types'

export function resolveMediaUrl(
  media: number | Media | null | undefined,
): { url: string; alt: string; width?: number; height?: number } | null {
  if (!media || typeof media === 'number') return null
  if (!media.url) return null
  return {
    url: media.url,
    alt: media.alt || media.filename || 'ptmarket.pt',
    width: media.width ?? undefined,
    height: media.height ?? undefined,
  }
}
