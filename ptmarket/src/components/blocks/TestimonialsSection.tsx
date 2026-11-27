import { Quote } from 'lucide-react'
import { MotionReveal } from '@/components/ui/MotionReveal'
import type { Page } from '@/payload-types'

type TestimonialsProps = Extract<
  NonNullable<Page['layout']>[number],
  { blockType: 'testimonials' }
>

export function TestimonialsSection(block: TestimonialsProps) {
  return (
    <section
      id={block.anchorId || 'confianca'}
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

        {block.metrics && block.metrics.length > 0 ? (
          <MotionReveal delay={0.05}>
            <div className="mt-10 grid gap-4 rounded-3xl border border-slate-200 bg-[#FAFAFA] p-6 sm:grid-cols-2 lg:grid-cols-4">
              {block.metrics.map((metric, idx) => (
                <div key={`${metric.label}-${idx}`} className="px-3 py-2 text-center">
                  <p className="font-display text-2xl font-extrabold text-[#0F2A44] sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </MotionReveal>
        ) : null}

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {(block.items || []).map((item, idx) => (
            <MotionReveal key={`${item.authorName}-${idx}`} delay={idx * 0.06}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#FAFAFA] p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Quote className="h-6 w-6 text-[#0E9F6E]" aria-hidden="true" />
                    {item.tag ? (
                      <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-semibold text-[#065F46]">
                        {item.tag}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-200/80 pt-4">
                  <p className="font-display text-sm font-bold text-[#0F2A44]">
                    {item.authorName}
                  </p>
                  <p className="text-xs text-slate-600">
                    {item.authorRole} · {item.entity}
                  </p>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
