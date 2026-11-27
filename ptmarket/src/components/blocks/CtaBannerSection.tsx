import Link from 'next/link'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { MotionReveal } from '@/components/ui/MotionReveal'
import type { Page } from '@/payload-types'

type CtaBannerProps = Extract<
  NonNullable<Page['layout']>[number],
  { blockType: 'ctaBanner' }
>

export function CtaBannerSection(block: CtaBannerProps) {
  const theme = block.theme || 'navy'
  const isLight = theme === 'light'
  const isEmerald = theme === 'emerald'

  return (
    <section
      id={block.anchorId || undefined}
      className="bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div
            style={
              isLight
                ? undefined
                : {
                    backgroundColor: isEmerald
                      ? 'var(--brand-accent-strong)'
                      : 'var(--brand-primary)',
                  }
            }
            className={`relative overflow-hidden rounded-3xl px-6 py-10 sm:px-12 sm:py-14 ${
              isLight
                ? 'border border-slate-200 bg-[#FAFAFA] text-[#0F2A44]'
                : 'text-white shadow-xl shadow-slate-900/10'
            }`}
          >
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                {block.eyebrow ? (
                  <p
                    className={`text-xs font-bold tracking-wider uppercase ${
                      isLight ? 'text-[#065F46]' : 'text-[#6EE7B7]'
                    }`}
                  >
                    {block.eyebrow}
                  </p>
                ) : null}
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {block.title}
                </h2>
                <p
                  className={`mt-3 text-base leading-relaxed ${
                    isLight ? 'text-slate-600' : 'text-slate-200'
                  }`}
                >
                  {block.description}
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Link
                  href={block.primaryCta.href}
                  target={block.primaryCta.openInNewTab ? '_blank' : undefined}
                  rel={block.primaryCta.openInNewTab ? 'noopener noreferrer' : undefined}
                  style={
                    isLight
                      ? { backgroundColor: 'var(--brand-accent-strong)' }
                      : undefined
                  }
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all ${
                    isLight
                      ? 'text-white hover:opacity-95'
                      : 'bg-white text-[#0F2A44] hover:bg-slate-100'
                  }`}
                >
                  <span>{block.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {block.secondaryCta?.label && block.secondaryCta?.href ? (
                  <Link
                    href={block.secondaryCta.href}
                    target={block.secondaryCta.openInNewTab ? '_blank' : undefined}
                    rel={block.secondaryCta.openInNewTab ? 'noopener noreferrer' : undefined}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition-colors ${
                      isLight
                        ? 'border-slate-300 bg-white text-[#0F2A44] hover:bg-slate-50'
                        : 'border-white/30 bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <span>{block.secondaryCta.label}</span>
                    {block.secondaryCta.openInNewTab ? (
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    ) : null}
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  )
}
