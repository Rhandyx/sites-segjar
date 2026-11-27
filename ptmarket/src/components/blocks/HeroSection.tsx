import Link from 'next/link'
import { ArrowRight, CheckCircle2, ExternalLink, QrCode, ShieldCheck, Store } from 'lucide-react'
import { MotionReveal } from '@/components/ui/MotionReveal'
import { resolveMediaUrl } from '@/lib/payload'
import type { Page } from '@/payload-types'

type HeroProps = Extract<NonNullable<Page['layout']>[number], { blockType: 'hero' }>

export function HeroSection(block: HeroProps) {
  const heroMedia = resolveMediaUrl(block.heroImage)
  const stats =
    block.showcaseStats && block.showcaseStats.length > 0
      ? block.showcaseStats
      : [
          { value: '0%', label: 'Comissão p/ lojas apoiadas' },
          { value: '15s', label: 'Pagamento rápido MB WAY' },
          { value: 'CCP', label: 'Ajuste Direto até 3 anos' },
        ]

  return (
    <section
      id={block.anchorId || undefined}
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-[#FAFAFA] to-[#F3F6FA] pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Padrão geométrico subtil de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-30"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Coluna de Proposta de Valor */}
          <div className="lg:col-span-7">
            {block.eyebrow ? (
              <MotionReveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-[#ECFDF5] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#065F46]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {block.eyebrow}
                </span>
              </MotionReveal>
            ) : null}

            <MotionReveal delay={0.05}>
              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#0F2A44] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                {block.title}
              </h1>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {block.subtitle}
              </p>
            </MotionReveal>

            <MotionReveal delay={0.15}>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href={block.primaryCta.href}
                  target={block.primaryCta.openInNewTab ? '_blank' : undefined}
                  rel={block.primaryCta.openInNewTab ? 'noopener noreferrer' : undefined}
                  style={{ backgroundColor: 'var(--brand-accent-strong)' }}
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2A44]"
                >
                  <span>{block.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {block.secondaryCta?.label && block.secondaryCta?.href ? (
                  <Link
                    href={block.secondaryCta.href}
                    target={block.secondaryCta.openInNewTab ? '_blank' : undefined}
                    rel={block.secondaryCta.openInNewTab ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-[#0F2A44] shadow-xs transition-colors hover:border-[#0F2A44] hover:bg-slate-50"
                  >
                    <span>{block.secondaryCta.label}</span>
                    {block.secondaryCta.openInNewTab ? (
                      <ExternalLink className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    ) : null}
                  </Link>
                ) : null}
              </div>
            </MotionReveal>

            {block.trustPills && block.trustPills.length > 0 ? (
              <MotionReveal delay={0.2}>
                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-slate-700">
                  {block.trustPills.map((pill, idx) => (
                    <li key={`${pill.text}-${idx}`} className="inline-flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#0E9F6E]"
                        aria-hidden="true"
                      />
                      <span>{pill.text}</span>
                    </li>
                  ))}
                </ul>
              </MotionReveal>
            ) : null}
          </div>

          {/* Coluna Visual: Simulação de Ecossistema / Painel */}
          <div className="lg:col-span-5">
            <MotionReveal delay={0.12}>
              <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-7">
                {heroMedia ? (
                  <div className="mb-5 overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                    <img
                      src={heroMedia.url}
                      alt={heroMedia.alt}
                      className="h-48 w-full object-cover"
                    />
                  </div>
                ) : null}

                <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F2A44] text-white">
                      <Store className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                        {block.showcaseBadge || 'Gestão Simples e Centralizada'}
                      </p>
                      <p className="font-display text-sm font-bold text-[#0F2A44]">
                        {block.showcaseTitle || 'Portal Próprio do Município + Montra Nacional'}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-xs font-bold text-[#065F46]">
                    0% Comissão
                  </span>
                </div>

                {/* Cartões ilustrativos de fluxo */}
                <div className="mt-5 space-y-3">
                  <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0F2A44]">
                        Site Próprio da Autarquia
                      </span>
                      <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] text-slate-600 shadow-2xs">
                        compreemconcelho.pt
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600">
                      3 modelos visuais (Bairro, Editorial, Catálogo) · Lojas apoiadas + Cartão da Cidade
                    </p>
                  </div>

                  <div className="rounded-2xl border border-emerald-200/80 bg-[#ECFDF5]/60 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#065F46]">
                        Montra Nacional
                      </span>
                      <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] text-[#065F46] shadow-2xs">
                        lojaportugal.pt
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-700">
                      {block.showcaseSubtitle ||
                        'Todas as lojas ativas num só catálogo com pagamento direto para a conta do lojista.'}
                    </p>
                  </div>

                  <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <QrCode className="h-5 w-5 text-[#0F2A44]" aria-hidden="true" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">
                          Faturação AT + Cartão da Cidade
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Moloni / InvoiceXpress · IVA 6%, 13%, 23% e Art. 53.º
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#065F46]">Ativo</span>
                  </div>
                </div>

                {/* Mini métricas */}
                <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-slate-100 pt-4">
                  {stats.map((stat, idx) => (
                    <div key={`${stat.label}-${idx}`} className="text-center">
                      <p className="font-display text-xl font-extrabold text-[#0F2A44]">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-tight text-slate-600">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
