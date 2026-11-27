import Link from 'next/link'
import type { Metadata } from 'next'
import { RenderBlocks } from '@/components/blocks/RenderBlocks'
import { getPageBySlug, getSiteGlobals } from '@/lib/payload'
import { buildMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const [{ settings }, page] = await Promise.all([
    getSiteGlobals(),
    getPageBySlug('home'),
  ])

  return buildMetadata({
    title: page?.seo?.metaTitle || page?.title,
    description: page?.seo?.metaDescription,
    ogImage: page?.seo?.ogImage,
    noIndex: page?.seo?.noIndex,
    path: '/',
    settings,
  })
}

export default async function HomePage() {
  const page = await getPageBySlug('home')

  if (!page) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <span className="inline-block rounded-full bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold text-[#065F46]">
          ptmarket.pt — Segjar Soluções, Lda
        </span>
        <h1 className="mt-5 font-display text-3xl font-extrabold text-[#0F2A44] sm:text-4xl">
          O comércio local do seu concelho na montra de todo o país.
        </h1>
        <p className="mt-4 text-base text-slate-600">
          O website está instalado. Execute <code>npm run seed</code> ou aceda ao painel de
          administração para configurar os blocos da página inicial.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            href="/admin"
            style={{ backgroundColor: 'var(--brand-accent-strong)' }}
            className="rounded-xl px-5 py-3 text-sm font-semibold text-white"
          >
            Abrir Painel /admin
          </Link>
        </div>
      </section>
    )
  }

  return <RenderBlocks blocks={page.layout} />
}
