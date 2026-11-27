'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { MotionReveal } from '@/components/ui/MotionReveal'
import type { Page } from '@/payload-types'

type FaqProps = Extract<
  NonNullable<Page['layout']>[number],
  { blockType: 'faq' }
>

const CATEGORY_FILTERS = [
  { id: 'todas', label: 'Todas' },
  { id: 'autarquias', label: 'Autarquias e Associações' },
  { id: 'lojistas', label: 'Lojistas e Fiscalidade' },
  { id: 'geral', label: 'Técnica e Geral' },
]

export function FaqSection(block: FaqProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('todas')
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const items = block.items || []
  const filteredItems =
    selectedCategory === 'todas'
      ? items
      : items.filter((item) => item.category === selectedCategory)

  return (
    <section
      id={block.anchorId || 'faq'}
      className="bg-[#FAFAFA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="text-center">
            {block.eyebrow ? (
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold tracking-wider text-[#0F2A44] uppercase shadow-2xs">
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

        {block.enableCategoryFilter ? (
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {CATEGORY_FILTERS.map((filter) => {
              const active = selectedCategory === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(filter.id)
                    setOpenIndex(0)
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#0F2A44] text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        ) : null}

        <div className="mt-10 space-y-3">
          {filteredItems.map((item, idx) => {
            const isOpen = openIndex === idx
            const panelId = `faq-panel-${idx}`
            return (
              <div
                key={`${item.question}-${idx}`}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-xs"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-base font-bold text-[#0F2A44] sm:text-[17px]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0E9F6E]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-slate-100 px-5 pt-4 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6">
                        {item.answer}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
