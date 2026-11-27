'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, LockKeyhole, Menu, X } from 'lucide-react'
import type { Header, SiteSetting } from '@/payload-types'
import { resolveMediaUrl } from '@/lib/media'

interface SiteHeaderProps {
  settings: SiteSetting | null
  header: Header | null
}

const DEFAULT_NAV = [
  { label: 'Soluções', href: '/#solucoes', openInNewTab: false },
  { label: 'Autarquias', href: '/autarquias', openInNewTab: false },
  { label: 'Lojistas', href: '/lojistas', openInNewTab: false },
  { label: 'Preços', href: '/#precos', openInNewTab: false },
  { label: 'Notícias', href: '/noticias', openInNewTab: false },
  { label: 'Contactos', href: '/#contactos', openInNewTab: false },
]

export function SiteHeader({ settings, header }: SiteHeaderProps) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const siteName = settings?.siteName || 'ptmarket.pt'
  const logoMedia = resolveMediaUrl(settings?.logo)
  const navItems =
    header?.navItems && header.navItems.length > 0 ? header.navItems : DEFAULT_NAV

  const secondaryLabel = header?.secondaryLink?.label || 'Área de Gestão'
  const secondaryHref = header?.secondaryLink?.href || 'https://admin.ptmarket.pt'
  const secondaryNewTab = header?.secondaryLink?.openInNewTab ?? true

  const ctaLabel = header?.ctaButton?.label || 'Pedir Demo'
  const ctaHref = header?.ctaButton?.href || '/#contactos'
  const ctaNewTab = header?.ctaButton?.openInNewTab ?? false

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2A44]"
          aria-label={`${siteName} — Página inicial`}
        >
          {logoMedia ? (
            <img
              src={logoMedia.url}
              alt={logoMedia.alt || siteName}
              className="h-9 w-auto object-contain"
            />
          ) : (
            <span className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F2A44] font-display text-sm font-extrabold text-white">
                PT
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight text-[#0F2A44]">
                pt<span className="text-[#0E9F6E]">market</span>.pt
              </span>
            </span>
          )}
        </Link>

        {/* Navegação Desktop */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item, idx) => {
            const isActive =
              item.href !== '/' &&
              !item.href.startsWith('/#') &&
              pathname.startsWith(item.href)
            return (
              <Link
                key={`${item.href}-${idx}`}
                href={item.href}
                target={item.openInNewTab ? '_blank' : undefined}
                rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-slate-100 font-semibold text-[#0F2A44]'
                    : 'text-slate-700 hover:bg-slate-100/70 hover:text-[#0F2A44]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Ações Desktop */}
        <div className="hidden items-center gap-3 lg:flex">
          {secondaryLabel && secondaryHref ? (
            <a
              href={secondaryHref}
              target={secondaryNewTab ? '_blank' : undefined}
              rel={secondaryNewTab ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-1.5 border-r border-slate-200 pr-3.5 text-xs font-medium text-slate-600 transition-colors hover:text-[#0F2A44]"
            >
              <LockKeyhole className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span>{secondaryLabel}</span>
              <ArrowUpRight className="h-3 w-3 text-slate-400" aria-hidden="true" />
            </a>
          ) : null}

          <Link
            href={ctaHref}
            target={ctaNewTab ? '_blank' : undefined}
            rel={ctaNewTab ? 'noopener noreferrer' : undefined}
            style={{ backgroundColor: 'var(--brand-accent-strong)' }}
            className="inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2A44]"
          >
            {ctaLabel}
          </Link>
        </div>

        {/* Botão Menu Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Gaveta Mobile */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <nav
              aria-label="Navegação móvel"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4"
            >
              {navItems.map((item, idx) => (
                <Link
                  key={`mobile-${item.href}-${idx}`}
                  href={item.href}
                  target={item.openInNewTab ? '_blank' : undefined}
                  rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-base font-medium text-slate-800 transition-colors hover:bg-slate-100"
                >
                  {item.label}
                </Link>
              ))}

              <div className="my-2 border-t border-slate-200 pt-3 flex flex-col gap-2.5">
                {secondaryLabel && secondaryHref ? (
                  <a
                    href={secondaryHref}
                    target={secondaryNewTab ? '_blank' : undefined}
                    rel={secondaryNewTab ? 'noopener noreferrer' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-700"
                  >
                    <span className="inline-flex items-center gap-2">
                      <LockKeyhole className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      {secondaryLabel}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>
                ) : null}

                <Link
                  href={ctaHref}
                  onClick={() => setMobileOpen(false)}
                  style={{ backgroundColor: 'var(--brand-accent-strong)' }}
                  className="inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-white"
                >
                  {ctaLabel}
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
