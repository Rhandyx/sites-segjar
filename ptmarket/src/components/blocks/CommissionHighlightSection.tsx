import Link from 'next/link'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { DynamicIcon } from '@/components/ui/DynamicIcon'
import { MotionReveal } from '@/components/ui/MotionReveal'
import type { Page } from '@/payload-types'

type CommissionProps = Extract<
  NonNullable<Page['layout']>[number],
  { blockType: 'commissionHighlight' }
>

export function CommissionHighlightSection(block: CommissionProps) {
  return (
    <section
      id={block.anchorId || 'autarquias'}
      style={{ backgroundColor: 'var(--brand-primary)' }}
      className="relative overflow-hidden py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Bloco Tipográfico 8% -> 0% */}
          <div className="min-w-0 lg:col-span-5">
            <MotionReveal>
              {block.eyebrow ? (
                <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 text-xs font-bold tracking-wider text-[#6EE7B7] uppercase">
                  {block.eyebrow}
                </span>
              ) : null}

              <div className="mt-6 flex items-baseline gap-4">
                <span className="font-display text-4xl font-bold text-slate-400 line-through decoration-rose-400/80 decoration-4 sm:text-5xl">
                  {block.oldRate || '8%'}
                </span>
                <span className="font-display text-6xl font-extrabold tracking-tight text-[#34D399] sm:text-7xl">
                  {block.newRate || '0%'}
                </span>
              </div>

              {block.rateCaption ? (
                <p className="mt-2 text-sm font-semibold text-emerald-200">
                  {block.rateCaption}
                </p>
              ) : null}

              <h2 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {block.title}
              </h2>

              {block.subtitle ? (
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  {block.subtitle}
                </p>
              ) : null}

              {block.cta?.label && block.cta?.href ? (
                <div className="mt-7">
                  {(() => {
                    const isExternal = /^https?:\/\//.test(block.cta.href)
                    return (
                      <Link
                        href={block.cta.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        style={{ backgroundColor: 'var(--brand-accent-strong)' }}
                        className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                      >
                        <span>{block.cta.label}</span>
                        {isExternal ? (
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        )}
                      </Link>
                    )
                  })()}
                </div>
              ) : null}
            </MotionReveal>
          </div>

          {/* Destaques + Tabela Comparativa */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-3">
              {(block.highlights || []).map((item, idx) => (
                <MotionReveal key={`${item.title}-${idx}`} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-slate-700/80 bg-slate-900/45 p-5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/15 text-[#34D399]">
                      <DynamicIcon name={item.icon} className="h-4 w-4" />
                    </span>
                    <h3 className="mt-3 font-display text-sm font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>

            {block.comparisonRows && block.comparisonRows.length > 0 ? (
              <MotionReveal delay={0.14}>
                <div className="overflow-x-auto rounded-2xl border border-slate-700/80 bg-slate-900/60">
                  <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-700/80 text-xs tracking-wider text-slate-300 uppercase">
                        <th className="px-5 py-3.5 font-semibold">Característica</th>
                        <th className="px-5 py-3.5 font-semibold">Loja Independente</th>
                        <th className="bg-emerald-950/50 px-5 py-3.5 font-bold text-[#6EE7B7]">
                          Loja Patrocinada (0%)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-200">
                      {block.comparisonRows.map((row, rIdx) => (
                        <tr key={`${row.feature}-${rIdx}`}>
                          <td className="px-5 py-3.5 font-medium text-white">
                            {row.feature}
                          </td>
                          <td className="px-5 py-3.5 text-slate-300">
                            {row.independentValue}
                          </td>
                          <td className="bg-emerald-950/30 px-5 py-3.5 font-semibold text-[#6EE7B7]">
                            {row.sponsoredValue}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </MotionReveal>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
