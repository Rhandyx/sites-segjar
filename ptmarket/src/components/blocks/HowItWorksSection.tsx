import { Check } from 'lucide-react'
import { DynamicIcon } from '@/components/ui/DynamicIcon'
import { MotionReveal } from '@/components/ui/MotionReveal'
import { resolveMediaUrl } from '@/lib/payload'
import type { Page } from '@/payload-types'

type HowItWorksProps = Extract<
  NonNullable<Page['layout']>[number],
  { blockType: 'howItWorks' }
>

export function HowItWorksSection(block: HowItWorksProps) {
  const archMedia = resolveMediaUrl(block.architectureImage)

  return (
    <section
      id={block.anchorId || 'solucoes'}
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="mx-auto max-w-3xl text-center">
            {block.eyebrow ? (
              <span className="inline-block rounded-full bg-slate-100 px-3.5 py-1 text-xs font-bold tracking-wider text-[#0F2A44] uppercase">
                {block.eyebrow}
              </span>
            ) : null}
            <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#0F2A44] sm:text-4xl">
              {block.title}
            </h2>
            {block.subtitle ? (
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {block.subtitle}
              </p>
            ) : null}
          </div>
        </MotionReveal>

        {/* Cartões dos 3 Pilares */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {(block.steps || []).map((step, idx) => (
            <MotionReveal key={`${step.title}-${idx}`} delay={idx * 0.06}>
              <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-[#FAFAFA] p-6 transition-shadow hover:shadow-md sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F2A44] text-white">
                    <DynamicIcon name={step.icon} className="h-5 w-5" />
                  </span>
                  <div className="flex items-center gap-2">
                    {step.badge ? (
                      <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 text-xs font-semibold text-[#065F46]">
                        {step.badge}
                      </span>
                    ) : null}
                    <span className="font-mono text-sm font-bold text-slate-400">
                      {step.stepNumber}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#0F2A44]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>

                {step.highlights && step.highlights.length > 0 ? (
                  <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4 text-sm text-slate-700">
                    {step.highlights.map((item, hIdx) => (
                      <li key={`${item.text}-${hIdx}`} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0E9F6E]"
                          aria-hidden="true"
                        />
                        <span>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </MotionReveal>
          ))}
        </div>

        {/* Bloco visual de arquitetura do Modelo Misto */}
        {archMedia || block.architectureTitle ? (
          <MotionReveal delay={0.12}>
            <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className={archMedia ? 'lg:col-span-5' : 'lg:col-span-12'}>
                  <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0F2A44] shadow-2xs">
                    Gestão Centralizada
                  </span>
                  {block.architectureTitle ? (
                    <h3 className="mt-3 font-display text-xl font-bold text-[#0F2A44] sm:text-2xl">
                      {block.architectureTitle}
                    </h3>
                  ) : null}
                  {block.architectureSummary ? (
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {block.architectureSummary}
                    </p>
                  ) : null}
                </div>

                {archMedia ? (
                  <div className="lg:col-span-7">
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xs">
                      <img
                        src={archMedia.url}
                        alt={archMedia.alt}
                        className="h-auto w-full rounded-xl object-contain"
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </MotionReveal>
        ) : null}
      </div>
    </section>
  )
}
