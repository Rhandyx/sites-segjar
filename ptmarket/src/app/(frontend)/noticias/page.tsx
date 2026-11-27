import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { MotionReveal } from '@/components/ui/MotionReveal'
import { getPublishedPosts, getSiteGlobals, resolveMediaUrl } from '@/lib/payload'
import { buildMetadata } from '@/lib/seo'

export const dynamic = 'force-dynamic'

const CATEGORY_LABELS: Record<string, string> = {
  todas: 'Todas as Publicações',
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

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSiteGlobals()
  return buildMetadata({
    title: 'Notícias e Guias para Autarquias e Comércio Local',
    description:
      'Artigos práticos sobre contratação pública (CCP), comércio local digital, MB WAY e Multibanco direto ao IBAN, faturação AT e estratégia municipal.',
    path: '/noticias',
    settings,
  })
}

export default async function NoticiasPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>
}) {
  const { categoria } = await searchParams
  const activeCategory = categoria || 'todas'
  const posts = await getPublishedPosts(activeCategory)

  return (
    <section className="bg-[#FAFAFA] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold tracking-wider text-[#065F46] uppercase">
              Guias para Autarquias e Comércio Local
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0F2A44] sm:text-5xl">
              Notícias e Guias Técnicos
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Análises práticas sobre o Código dos Contratos Públicos (CCP), modernização de
              Bairros Comerciais Digitais, faturação certificada e estratégia de comércio
              local em Portugal.
            </p>
          </div>
        </MotionReveal>

        {/* Filtro por Categoria */}
        <div className="mt-10 flex flex-wrap gap-2">
          {Object.entries(CATEGORY_LABELS).map(([key, label]) => {
            const isActive = activeCategory === key
            const href = key === 'todas' ? '/noticias' : `/noticias?categoria=${key}`
            return (
              <Link
                key={key}
                href={href}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? 'bg-[#0F2A44] text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {label}
              </Link>
            )
          })}
        </div>

        {/* Lista de Artigos */}
        {posts.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-10 text-center">
            <p className="font-display text-lg font-bold text-[#0F2A44]">
              Ainda não existem publicações nesta categoria.
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Selecione outra categoria ou consulte todos os artigos disponíveis.
            </p>
            <Link
              href="/noticias"
              className="mt-5 inline-flex items-center rounded-xl bg-[#0F2A44] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Ver todas as notícias
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, idx) => {
              const cover = resolveMediaUrl(post.coverImage)
              const categoryLabel =
                CATEGORY_LABELS[post.category] || post.category

              return (
                <MotionReveal key={post.id} delay={idx * 0.05}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xs transition-all hover:border-slate-300 hover:shadow-lg">
                    <Link href={`/noticias/${post.slug}`} className="block overflow-hidden bg-slate-100">
                      {cover ? (
                        <img
                          src={cover.url}
                          alt={cover.alt || post.title}
                          className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-52 w-full items-center justify-center bg-gradient-to-br from-[#0F2A44] to-[#163B5C] p-6 text-white">
                          <span className="font-display text-xl font-bold">ptmarket.pt</span>
                        </div>
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 font-semibold text-[#065F46]">
                          {categoryLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {post.readingTime} min de leitura
                        </span>
                      </div>

                      <h2 className="mt-4 font-display text-xl font-bold leading-snug text-[#0F2A44]">
                        <Link
                          href={`/noticias/${post.slug}`}
                          className="transition-colors group-hover:text-[#097D56]"
                        >
                          {post.title}
                        </Link>
                      </h2>

                      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                        {post.excerpt}
                      </p>

                      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {formatDatePt(post.publishedAt)}
                        </span>
                        <Link
                          href={`/noticias/${post.slug}`}
                          className="inline-flex items-center gap-1 font-semibold text-[#0F2A44] transition-colors group-hover:text-[#097D56]"
                        >
                          <span>Ler artigo</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </MotionReveal>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
