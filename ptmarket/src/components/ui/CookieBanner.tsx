'use client'

import Link from 'next/link'
import Script from 'next/script'
import { useEffect, useState } from 'react'
import { Cookie, ShieldCheck, X } from 'lucide-react'

const STORAGE_KEY = 'ptmarket_cookie_consent_v1'

interface CookieBannerProps {
  title?: string | null
  text?: string | null
  analyticsProvider?: 'none' | 'ga4' | 'plausible' | null
  googleAnalyticsId?: string | null
  plausibleDomain?: string | null
}

type ConsentValue = 'essential' | 'all' | null

export function CookieBanner({
  title,
  text,
  analyticsProvider,
  googleAnalyticsId,
  plausibleDomain,
}: CookieBannerProps) {
  const [consent, setConsent] = useState<ConsentValue>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved === 'essential' || saved === 'all') {
        setConsent(saved)
      }
    } catch {
      // Ignorado se o armazenamento local estiver restrito
    }
  }, [])

  const saveConsent = (value: 'essential' | 'all') => {
    setConsent(value)
    try {
      window.localStorage.setItem(STORAGE_KEY, value)
    } catch {
      // Ignorado
    }
  }

  const allowAnalytics = consent === 'all'

  return (
    <>
      {allowAnalytics && analyticsProvider === 'ga4' && googleAnalyticsId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
            strategy="afterInteractive"
          />
          <Script id="ptmarket-ga4" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${googleAnalyticsId}', { anonymize_ip: true });`}
          </Script>
        </>
      ) : null}

      {allowAnalytics && analyticsProvider === 'plausible' && plausibleDomain ? (
        <Script
          defer
          data-domain={plausibleDomain}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      ) : null}

      {mounted && consent === null ? (
        <aside
          aria-label="Aviso de cookies e privacidade"
          className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-md rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-2xl backdrop-blur-md sm:left-auto sm:right-6 sm:bottom-6"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#ECFDF5] text-[#065F46]">
                <Cookie className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="font-display text-sm font-bold text-slate-950">
                {title || 'Privacidade e Cookies'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => saveConsent('essential')}
              aria-label="Fechar e manter apenas cookies essenciais"
              className="rounded-lg p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
            {text ||
              'Utilizamos cookies estritamente necessários para o funcionamento seguro da plataforma e, mediante consentimento, cookies estatísticos.'}{' '}
            <Link
              href="/politica-de-cookies"
              className="font-semibold text-[#0F2A44] underline underline-offset-2 hover:text-[#097D56]"
            >
              Política de Cookies
            </Link>
            .
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => saveConsent('all')}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0F2A44] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0A1F33]"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Aceitar Todos
            </button>
            <button
              type="button"
              onClick={() => saveConsent('essential')}
              className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              Apenas Essenciais
            </button>
          </div>
        </aside>
      ) : null}
    </>
  )
}
