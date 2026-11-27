'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Check, ExternalLink, Minus } from 'lucide-react'
import { MotionReveal } from '@/components/ui/MotionReveal'
import type { Page } from '@/payload-types'

type PricingProps = Extract<
  NonNullable<Page['layout']>[number],
  { blockType: 'pricing' }
>

type ParsedTier = {
  label: string
  value: string
  note?: string
}

/**
 * Extracts structured billing bracket data from a feature string formatted as
 * `"Até ...: ..."` or `"Acima de ...: ..."`.
 */
function parseTierFeature(text: string): ParsedTier | null {
  const match = text.match(/^((?:Até|Acima de)\s+[^:]+):\s*([^(]+?)(?:\s*\(([^)]+)\))?$/)
  if (!match) return null
  return {
    label: match[1].trim(),
    value: match[2].trim(),
    note: match[3]?.trim(),
  }
}

export function PricingSection(block: PricingProps) {
  const tabs = block.tabs || []
  const [activeTabId, setActiveTabId] = useState<string>(
    tabs[0]?.tabId || 'entidades-publicas',
  )

  const currentTab = tabs.find((t) => t.tabId === activeTabId) || tabs[0]

  return (
    <section
      id={block.anchorId || 'precos'}
      className="bg-[#FAFAFA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="mx-auto max-w-3xl text-center">
            {block.eyebrow ? (
              <span className="inline-block rounded-full bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold tracking-wider text-[#065F46] uppercase">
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

        {/* Seletor de Separadores */}
        {tabs.length > 1 ? (
          <div className="mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label="Destinatários dos pacotes"
              className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs"
            >
              {tabs.map((tab) => {
                const isSelected = tab.tabId === currentTab?.tabId
                return (
                  <button
                    key={tab.tabId}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveTabId(tab.tabId)}
                    className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                      isSelected
                        ? 'bg-[#0F2A44] text-white shadow-sm'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-[#0F2A44]'
                    }`}
                  >
                    {tab.tabLabel}
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}

        {currentTab?.tabDescription ? (
          <p className="mx-auto mt-5 max-w-2xl text-center text-sm text-slate-600">
            {currentTab.tabDescription}
          </p>
        ) : null}

        {/* Grelha de Planos */}
        {currentTab ? (
          <div
            role="tabpanel"
            className={`mt-10 grid gap-6 ${
              (currentTab.plans || []).length === 2
                ? 'mx-auto max-w-5xl lg:grid-cols-2'
                : 'lg:grid-cols-3'
            }`}
          >
            {(currentTab.plans || []).map((plan, pIdx) => {
              const isHighlighted = Boolean(plan.highlighted)
              const features = plan.features || []
              const parsedTiers = features.map((feat) => parseTierFeature(feat.text))
              const hasTierFeatures =
                features.length > 0 && parsedTiers.every((tier) => tier !== null)
              return (
                <article
                  key={`${plan.name}-${pIdx}`}
                  className={`relative flex h-full flex-col rounded-3xl border p-6 sm:p-8 ${
                    isHighlighted
                      ? 'border-[#0F2A44] bg-white shadow-xl shadow-slate-900/8 ring-1 ring-[#0F2A44]/10'
                      : 'border-slate-200 bg-white shadow-xs'
                  }`}
                >
                  <div className="flex flex-col items-start gap-2.5">
                    {plan.badge ? (
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                          isHighlighted
                            ? 'bg-[#ECFDF5] text-[#065F46]'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    ) : null}
                    <h3 className="font-display text-xl font-bold text-[#0F2A44]">
                      {plan.name}
                    </h3>
                  </div>

                  <div className="mt-5">
                    <p className="font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                      {plan.price}
                    </p>
                    {plan.pricePeriod ? (
                      <p className="mt-1 text-xs font-medium text-slate-500">
                        {plan.pricePeriod}
                      </p>
                    ) : null}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {plan.description}
                  </p>

                  {hasTierFeatures ? (
                    <div className="mt-6 flex-1 border-t border-slate-100 pt-5">
                      <div className="flex items-center justify-between gap-2 pb-2.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                        <span>Faturação mensal</span>
                        <span>Mensalidade (0%)</span>
                      </div>
                      <ul className="divide-y divide-slate-100 text-sm text-slate-700">
                        {features.map((feat, fIdx) => {
                          const tier = parsedTiers[fIdx]
                          if (!tier) return null
                          return (
                            <li
                              key={`${feat.text}-${fIdx}`}
                              className="py-2 first:pt-1 last:pb-1"
                            >
                              <div className="flex items-baseline justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-2">
                                  <Check
                                    className="h-4 w-4 shrink-0 text-[#0E9F6E]"
                                    aria-hidden="true"
                                  />
                                  <span className="text-slate-700">{tier.label}</span>
                                </div>
                                <span className="shrink-0 font-bold text-[#0F2A44] tabular-nums whitespace-nowrap">
                                  {tier.value}
                                </span>
                              </div>
                              {tier.note ? (
                                <p className="mt-0.5 pl-6 text-xs text-slate-500">
                                  {tier.note}
                                </p>
                              ) : null}
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                  ) : (
                    <ul className="mt-6 flex-1 space-y-3 border-t border-slate-100 pt-6 text-sm text-slate-700">
                      {features.map((feat, fIdx) => {
                        const included = feat.included !== false
                        return (
                          <li
                            key={`${feat.text}-${fIdx}`}
                            className={`flex items-start gap-2.5 ${
                              included ? 'text-slate-700' : 'text-slate-400'
                            }`}
                          >
                            {included ? (
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#0E9F6E]"
                                aria-hidden="true"
                              />
                            ) : (
                              <Minus
                                className="mt-0.5 h-4 w-4 shrink-0 text-slate-300"
                                aria-hidden="true"
                              />
                            )}
                            <span>{feat.text}</span>
                          </li>
                        )
                      })}
                    </ul>
                  )}

                  {plan.legalNote ? (
                    <div className="mt-5 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed font-medium text-slate-700">
                      {plan.legalNote}
                    </div>
                  ) : null}

                  <div className="mt-6">
                    {(() => {
                      const isExternal = /^https?:\/\//.test(plan.ctaHref)
                      return (
                        <Link
                          href={plan.ctaHref}
                          target={isExternal ? '_blank' : undefined}
                          rel={isExternal ? 'noopener noreferrer' : undefined}
                          style={
                            isHighlighted
                              ? { backgroundColor: 'var(--brand-accent-strong)' }
                              : undefined
                          }
                          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
                            isHighlighted
                              ? 'text-white hover:opacity-95'
                              : 'border border-slate-300 bg-white text-[#0F2A44] hover:border-[#0F2A44] hover:bg-slate-50'
                          }`}
                        >
                          <span>{plan.ctaLabel}</span>
                          {isExternal ? (
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          ) : null}
                        </Link>
                      )
                    })()}
                  </div>
                </article>
              )
            })}
          </div>
        ) : null}

        {block.footnote ? (
          <p className="mx-auto mt-8 max-w-4xl text-center text-xs leading-relaxed text-slate-500">
            {block.footnote}
          </p>
        ) : null}
      </div>
    </section>
  )
}
