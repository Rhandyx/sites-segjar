import Link from 'next/link'
import { ExternalLink, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'
import type { Footer, SiteSetting } from '@/payload-types'
import { resolveMediaUrl } from '@/lib/payload'

interface SiteFooterProps {
  settings: SiteSetting | null
  footer: Footer | null
}

const DEFAULT_COLUMNS = [
  {
    title: 'Plataforma',
    links: [
      { label: 'Modelo Misto', href: '/#solucoes', openInNewTab: false },
      { label: 'Para Autarquias', href: '/autarquias', openInNewTab: false },
      { label: 'Para Lojistas', href: '/lojistas', openInNewTab: false },
      { label: 'Planos e Preços', href: '/#precos', openInNewTab: false },
    ],
  },
  {
    title: 'Ecossistema Segjar',
    links: [
      { label: 'Loja Demo ao Vivo', href: 'https://demo.ptmarket.pt', openInNewTab: true },
      { label: 'Montra Nacional (lojaportugal.pt)', href: 'https://lojaportugal.pt', openInNewTab: true },
      { label: 'Área de Gestão', href: 'https://admin.ptmarket.pt', openInNewTab: true },
      { label: 'Notícias e Guias', href: '/noticias', openInNewTab: false },
    ],
  },
]

const DEFAULT_LEGAL = [
  { label: 'Política de Privacidade (RGPD)', href: '/politica-de-privacidade' },
  { label: 'Termos e Condições', href: '/termos-e-condicoes' },
  { label: 'Política de Cookies', href: '/politica-de-cookies' },
]

export function SiteFooter({ settings, footer }: SiteFooterProps) {
  const logoLight = resolveMediaUrl(settings?.logoLight)
  const siteName = settings?.siteName || 'ptmarket.pt'
  const companyName = settings?.companyName || 'Segjar Soluções, Lda'
  const nif = settings?.nif || '506925544'
  const email = settings?.email || 'comercial@ptmarket.pt'
  const phone = settings?.phone || '+351 220 000 000'
  const address =
    settings?.address || 'Av. da República, 1336, s/loja 7, 4430-192 Vila Nova de Gaia'

  const complaintsUrl =
    settings?.complaintsBookUrl || 'https://www.livroreclamacoes.pt/Inicio/'
  const complaintsLabel =
    settings?.complaintsBookLabel || 'Livro de Reclamações Eletrónico'

  const columns =
    footer?.columns && footer.columns.length > 0 ? footer.columns : DEFAULT_COLUMNS
  const legalLinks =
    footer?.legalLinks && footer.legalLinks.length > 0 ? footer.legalLinks : DEFAULT_LEGAL
  const showComplaintsBook = footer?.showComplaintsBook ?? true

  return (
    <footer
      style={{ backgroundColor: 'var(--brand-primary)' }}
      className="border-t border-slate-800 text-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Coluna institucional */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              {logoLight ? (
                <img
                  src={logoLight.url}
                  alt={logoLight.alt || siteName}
                  className="h-9 w-auto object-contain"
                />
              ) : (
                <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                  pt<span className="text-[#34D399]">market</span>.pt
                </span>
              )}
            </Link>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              {footer?.institutionalText ||
                'Plataforma portuguesa para marketplaces municipais, Bairros Comerciais Digitais e comércio local, operada pela Segjar Soluções, Lda.'}
            </p>

            <dl className="mt-6 space-y-2.5 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" aria-hidden="true" />
                <div>
                  <span className="font-semibold text-white">{companyName}</span> · NIPC{' '}
                  {nif}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" aria-hidden="true" />
                <span>{address}</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                  {email}
                </a>
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                  {phone}
                </a>
              </div>
            </dl>
          </div>

          {/* Colunas de navegação */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-4">
            {columns.map((col, idx) => (
              <div key={`${col.title}-${idx}`}>
                <h2 className="font-display text-sm font-bold tracking-wider text-white uppercase">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {(col.links || []).map((link, lIdx) => (
                    <li key={`${link.href}-${lIdx}`}>
                      <Link
                        href={link.href}
                        target={link.openInNewTab ? '_blank' : undefined}
                        rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-1 text-slate-300 transition-colors hover:text-white"
                      >
                        <span>{link.label}</span>
                        {link.openInNewTab ? (
                          <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Conformidade & Livro de Reclamações */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Conformidade e Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {legalLinks.map((link, idx) => (
                <li key={`${link.href}-${idx}`}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {showComplaintsBook ? (
              <div className="mt-6">
                <a
                  href={complaintsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-slate-600/80 bg-slate-900/50 px-4 py-3 text-left transition-colors hover:border-[#34D399] hover:bg-slate-900"
                >
                  <div>
                    <span className="block text-[11px] font-semibold tracking-wider text-[#6EE7B7] uppercase">
                      Portal Oficial
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-white">
                      {complaintsLabel}
                    </span>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>
              </div>
            ) : null}
          </div>
        </div>

        {/* Barra de selos tecnológicos */}
        {footer?.badges && footer.badges.length > 0 ? (
          <div className="mt-12 grid gap-3 border-t border-slate-800 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {footer.badges.map((badge, idx) => (
              <div
                key={`${badge.label}-${idx}`}
                className="rounded-xl border border-slate-700/70 bg-slate-900/35 px-4 py-3"
              >
                <p className="text-xs font-bold text-white">{badge.label}</p>
                {badge.sublabel ? (
                  <p className="mt-0.5 text-xs text-slate-300">{badge.sublabel}</p>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}

        {/* Barra inferior */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            {footer?.copyrightText ||
              `© ${new Date().getFullYear()} ${companyName} (NIPC ${nif}). Todos os direitos reservados.`}
          </p>
          {settings?.socialLinks && settings.socialLinks.length > 0 ? (
            <div className="flex flex-wrap items-center gap-4">
              {settings.socialLinks.map((social, idx) => (
                <a
                  key={`${social.url}-${idx}`}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {social.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
