import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import React from 'react'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { CookieBanner } from '@/components/ui/CookieBanner'
import { getSiteGlobals, resolveMediaUrl } from '@/lib/payload'
import './globals.css'

export const dynamic = 'force-dynamic'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['600', '700', '800'],
  display: 'swap',
})

function safeHexColor(value: string | null | undefined, fallback: string): string {
  if (!value) return fallback
  return /^#[0-9A-Fa-f]{6}$/.test(value.trim()) ? value.trim() : fallback
}

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSiteGlobals()
  const faviconMedia = resolveMediaUrl(settings?.favicon)

  return {
    title: {
      default: `${settings?.siteName || 'ptmarket.pt'} — Plataforma Portuguesa de Comércio Local e Marketplaces Municipais`,
      template: `%s`,
    },
    description:
      settings?.tagline ||
      'Plataforma portuguesa de comércio local e marketplaces municipais operada pela Segjar Soluções, Lda.',
    icons: {
      icon: faviconMedia?.url || '/favicon.svg',
    },
  }
}

export default async function FrontendLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { settings, header, footer } = await getSiteGlobals()

  const primaryColor = safeHexColor(settings?.primaryColor, '#0F2A44')
  const accentColor = safeHexColor(settings?.accentColor, '#0E9F6E')
  const backgroundColor = safeHexColor(settings?.backgroundColor, '#FAFAFA')

  const cssVars = {
    '--brand-primary': primaryColor,
    '--brand-accent': accentColor,
    '--brand-accent-strong': `color-mix(in srgb, ${accentColor} 78%, #000000)`,
    '--brand-bg': backgroundColor,
  } as React.CSSProperties

  return (
    <html
      lang="pt-PT"
      className={`${inter.variable} ${jakarta.variable}`}
      style={cssVars}
    >
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0F2A44] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Saltar para o conteúdo principal
        </a>

        <SiteHeader settings={settings} header={header} />

        <main id="conteudo-principal" className="flex-1">
          {children}
        </main>

        <SiteFooter settings={settings} footer={footer} />

        <CookieBanner
          title={settings?.cookieBannerTitle}
          text={settings?.cookieBannerText}
          analyticsProvider={settings?.analyticsProvider}
          googleAnalyticsId={settings?.googleAnalyticsId}
          plausibleDomain={settings?.plausibleDomain}
        />
      </body>
    </html>
  )
}
