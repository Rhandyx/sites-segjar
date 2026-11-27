import Link from 'next/link'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from 'lucide-react'
import { LexicalRenderer } from '@/components/ui/LexicalRenderer'
import {
  getPostBySlug,
  getPublishedPosts,
  getSiteGlobals,
  resolveMediaUrl,
} from '@/lib/payload'
import { buildMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

const CATEGORY_LABELS: Record<string, string> = {
  autarquias: 'Autarquias e Bairros Digitais',
  'comercio-local': 'Comércio Local',
  'legislacao-ccp': 'Legislação e CCP',
  'pagamentos-fiscalidade': 'Pagamentos e Fiscalidade',
  plataforma: 'Plataforma',
}

function formatDatePt(isoDate?: string | null): string {
  if (!isoDate) return ''
  try {
    return new Intl.DateTimeFormat('pt-PT', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(isoDate))
  } catch {
    return isoDate
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const [{ settings }, post] = await Promise.all([
    getSiteGlobals(),
    getPostBySlug(slug),
  ])

  if (!post) {
    return buildMetadata({
      title: 'Artigo não encontrado',
      path: `/noticias/${slug}`,
      settings,
    })
  }

  return buildMetadata({
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
    ogImage: post.seo?.ogImage || post.coverImage,
    path: `/noticias/${slug}`,
    settings,
  })
}

export default async function NoticiaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [post, allPosts] = await Promise.all([
    getPostBySlug(slug),
    getPublishedPosts(),
  ])

  if (!post) {
    notFound()
  }

  const cover = resolveMediaUrl(post.coverImage)
  const categoryLabel = CATEGORY_LABELS[post.category] || post.category
  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 2)

  return (
    <article className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Caminho de navegação" className="mb-8">
          <Link
            href="/noticias"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2A44] transition-colors hover:text-[#097D56]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar a Notícias e Guias
          </Link>
        </nav>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-[#ECFDF5] px-3 py-1 font-bold text-[#065F46]">
            {categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-600">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {formatDatePt(post.publishedAt)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-600">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {post.readingTime} min de leitura
          </span>
        </div>

        <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#0F2A44] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
          {post.title}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-slate-600">{post.excerpt}</p>

        <div className="mt-6 flex items-center gap-3 border-y border-slate-200 py-4 text-sm">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0F2A44] text-white">
            <User className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-semibold text-[#0F2A44]">{post.authorName}</p>
            {post.authorRole ? (
              <p className="text-xs text-slate-500">{post.authorRole}</p>
            ) : null}
          </div>
        </div>

        {cover ? (
          <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
            <img
              src={cover.url}
              alt={cover.alt || post.title}
              className="h-auto max-h-[440px] w-full object-cover"
            />
          </div>
        ) : null}

        <div className="mt-10">
          <LexicalRenderer content={post.content} />
        </div>

        {/* Call to Action Institucional */}
        <div
          style={{ backgroundColor: 'var(--brand-primary)' }}
          className="mt-14 rounded-3xl p-7 text-white sm:p-10"
        >
          <p className="text-xs font-bold tracking-wider text-[#6EE7B7] uppercase">
            Demonstração ao Vivo · 15 Minutos
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold">
            Quer ver o ptmarket.pt a funcionar para o seu concelho ou associação?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200">
            Testamos consigo uma compra em várias lojas com MB WAY direto ao IBAN de cada
            comerciante, faturação certificada AT (incluindo Art. 53.º) e o Cartão da Cidade QR.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/#contactos"
              style={{ backgroundColor: 'var(--brand-accent-strong)' }}
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
            >
              <span>Agendar Demonstração</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="https://demo.ptmarket.pt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
            >
              Ver Loja Demo
            </a>
          </div>
        </div>

        {/* Outros Artigos */}
        {related.length > 0 ? (
          <div className="mt-14 border-t border-slate-200 pt-10">
            <h2 className="font-display text-xl font-bold text-[#0F2A44]">
              Continue a explorar
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/noticias/${item.slug}`}
                  className="rounded-2xl border border-slate-200 bg-[#FAFAFA] p-5 transition-colors hover:border-[#0F2A44]"
                >
                  <p className="text-xs font-semibold text-[#065F46]">
                    {CATEGORY_LABELS[item.category] || item.category}
                  </p>
                  <p className="mt-2 font-display text-base font-bold text-[#0F2A44]">
                    {item.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  )
}
