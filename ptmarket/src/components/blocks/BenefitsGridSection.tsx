import { DynamicIcon } from '@/components/ui/DynamicIcon'
import { MotionReveal } from '@/components/ui/MotionReveal'
import type { Page } from '@/payload-types'

type BenefitsProps = Extract<
  NonNullable<Page['layout']>[number],
  { blockType: 'benefitsGrid' }
>

export function BenefitsGridSection(block: BenefitsProps) {
  const colsClass =
    block.columns === '2'
      ? 'sm:grid-cols-2'
      : block.columns === '4'
        ? 'sm:grid-cols-2 lg:grid-cols-4'
        : 'sm:grid-cols-2 lg:grid-cols-3'

  const bgClass = block.variant === 'tinted' ? 'bg-white' : 'bg-[#FAFAFA]'

  return (
    <section
      id={block.anchorId || 'conformidade'}
      className={`${bgClass} border-y border-slate-200/70 py-16 sm:py-24`}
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

        <div className={`mt-12 grid gap-6 ${colsClass}`}>
          {(block.items || []).map((item, idx) => (
            <MotionReveal key={`${item.title}-${idx}`} delay={Math.min(idx * 0.04, 0.2)}>
              <article className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-all hover:border-slate-300 hover:shadow-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#065F46]">
                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                  </span>
                  {item.badge ? (
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                      {item.badge}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#0F2A44]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
