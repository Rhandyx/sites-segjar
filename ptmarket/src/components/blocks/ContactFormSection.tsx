'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { CheckCircle2, Loader2, Send, ShieldCheck } from 'lucide-react'
import { MotionReveal } from '@/components/ui/MotionReveal'
import {
  contactFormSchema,
  PROFILE_LABELS,
  type ContactProfile,
} from '@/lib/validation/contact'
import type { Page } from '@/payload-types'

type ContactFormBlockProps = Extract<
  NonNullable<Page['layout']>[number],
  { blockType: 'contactForm' }
>

const PROFILES: { value: ContactProfile; label: string; orgPlaceholder: string }[] = [
  {
    value: 'camara-municipal',
    label: PROFILE_LABELS['camara-municipal'],
    orgPlaceholder: 'Ex.: Câmara Municipal de Gaia',
  },
  {
    value: 'junta-freguesia',
    label: PROFILE_LABELS['junta-freguesia'],
    orgPlaceholder: 'Ex.: Junta de Freguesia de Mafamude',
  },
  {
    value: 'associacao-comercial',
    label: PROFILE_LABELS['associacao-comercial'],
    orgPlaceholder: 'Ex.: Associação Comercial e Industrial',
  },
  {
    value: 'lojista',
    label: PROFILE_LABELS.lojista,
    orgPlaceholder: 'Ex.: Mercearia Tradicional / Concelho',
  },
  {
    value: 'outro',
    label: PROFILE_LABELS.outro,
    orgPlaceholder: 'Ex.: Empresa / Entidade / Município',
  },
]

export function ContactFormSection(block: ContactFormBlockProps) {
  const pathname = usePathname()
  const [profile, setProfile] = useState<ContactProfile>('camara-municipal')
  const [name, setName] = useState('')
  const [organization, setOrganization] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [rgpdConsent, setRgpdConsent] = useState(false)
  const [website, setWebsite] = useState('') // Honeypot anti-spam invisível

  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})

  const activeProfileMeta =
    PROFILES.find((item) => item.value === profile) || PROFILES[0]

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setServerError(null)
    setFieldErrors({})

    const payload = {
      profile,
      name,
      organization,
      email,
      phone,
      message,
      rgpdConsent,
      website,
      sourcePage: pathname || '/',
    }

    const clientCheck = contactFormSchema.safeParse(payload)
    if (!clientCheck.success) {
      setFieldErrors(clientCheck.error.flatten().fieldErrors)
      setServerError('Verifique os campos assinalados antes de submeter.')
      return
    }

    setSubmitting(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const json = (await response.json()) as {
        ok?: boolean
        error?: string
        fieldErrors?: Record<string, string[]>
      }

      if (!response.ok || !json.ok) {
        if (json.fieldErrors) {
          setFieldErrors(json.fieldErrors)
        }
        setServerError(
          json.error || 'Ocorreu um erro ao submeter o pedido. Tente novamente.',
        )
        return
      }

      setSubmitted(true)
      setName('')
      setOrganization('')
      setEmail('')
      setPhone('')
      setMessage('')
      setRgpdConsent(false)
      setWebsite('')
    } catch {
      setServerError(
        'Não foi possível estabelecer ligação. Verifique a sua ligação à Internet e tente novamente.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      id={block.anchorId || 'contactos'}
      className="border-t border-slate-200/80 bg-[#FAFAFA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Coluna de Informação */}
          <div className="lg:col-span-5">
            <MotionReveal>
              {block.eyebrow ? (
                <span className="inline-block rounded-full bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold tracking-wider text-[#065F46] uppercase">
                  {block.eyebrow}
                </span>
              ) : null}

              <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#0F2A44] sm:text-4xl">
                {block.title}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {block.description}
              </p>

              {block.highlights && block.highlights.length > 0 ? (
                <ul className="mt-8 space-y-3.5">
                  {block.highlights.map((item, idx) => (
                    <li
                      key={`${item.text}-${idx}`}
                      className="flex items-start gap-3 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#0E9F6E]"
                        aria-hidden="true"
                      />
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#0F2A44]">
                  <ShieldCheck className="h-4 w-4 text-[#0E9F6E]" aria-hidden="true" />
                  <span>Segjar Soluções, Lda</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  NIPC 506925544 · Av. da República, 1336, s/loja 7, 4430-192 Vila Nova de
                  Gaia ·{' '}
                  <a
                    href="mailto:comercial@ptmarket.pt"
                    className="font-semibold text-[#0F2A44] underline"
                  >
                    comercial@ptmarket.pt
                  </a>
                </p>
              </div>
            </MotionReveal>
          </div>

          {/* Coluna do Formulário */}
          <div className="lg:col-span-7">
            <MotionReveal delay={0.08}>
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
                <h3 className="font-display text-xl font-bold text-[#0F2A44]">
                  {block.formTitle || 'Pedir Demonstração ou Esclarecimento'}
                </h3>

                {submitted ? (
                  <div
                    role="status"
                    className="mt-6 rounded-2xl border border-emerald-200 bg-[#ECFDF5] p-6"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-[#065F46]"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="font-display text-lg font-bold text-[#065F46]">
                          {block.successTitle || 'Pedido registado com sucesso'}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-emerald-900">
                          {block.successMessage ||
                            'A nossa equipa recebeu o seu pedido e entrará em contacto brevemente.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="mt-4 inline-flex items-center rounded-xl border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-[#065F46] transition-colors hover:bg-emerald-50"
                        >
                          Enviar novo pedido
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    {/* Seletor Segmentado de Perfil */}
                    <div>
                      <span className="block text-xs font-bold tracking-wider text-slate-700 uppercase">
                        1. Selecione o seu perfil *
                      </span>
                      <div
                        role="radiogroup"
                        aria-label="Perfil do contacto"
                        className="mt-2.5 flex flex-wrap gap-2"
                      >
                        {PROFILES.map((item) => {
                          const active = profile === item.value
                          return (
                            <button
                              key={item.value}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => setProfile(item.value)}
                              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                                active
                                  ? 'border-[#0F2A44] bg-[#0F2A44] text-white shadow-xs'
                                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                              }`}
                            >
                              {item.label}
                            </button>
                          )
                        })}
                      </div>
                      {fieldErrors.profile?.[0] ? (
                        <p className="mt-1.5 text-xs font-medium text-rose-700">
                          {fieldErrors.profile[0]}
                        </p>
                      ) : null}
                    </div>

                    {/* Honeypot invisível para bots */}
                    <div aria-hidden="true" className="hidden">
                      <label htmlFor="contact-website-field">Website</label>
                      <input
                        id="contact-website-field"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-slate-800"
                        >
                          Nome completo *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ex.: Dra. Mariana Ferreira"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2A44] focus:ring-2 focus:ring-[#0F2A44]/15 focus:outline-none"
                        />
                        {fieldErrors.name?.[0] ? (
                          <p className="mt-1 text-xs font-medium text-rose-700">
                            {fieldErrors.name[0]}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-organization"
                          className="block text-sm font-semibold text-slate-800"
                        >
                          Entidade / Concelho *
                        </label>
                        <input
                          id="contact-organization"
                          name="organization"
                          type="text"
                          required
                          autoComplete="organization"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder={activeProfileMeta.orgPlaceholder}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2A44] focus:ring-2 focus:ring-[#0F2A44]/15 focus:outline-none"
                        />
                        {fieldErrors.organization?.[0] ? (
                          <p className="mt-1 text-xs font-medium text-rose-700">
                            {fieldErrors.organization[0]}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-slate-800"
                        >
                          Email institucional ou comercial *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="nome@entidade.pt"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2A44] focus:ring-2 focus:ring-[#0F2A44]/15 focus:outline-none"
                        />
                        {fieldErrors.email?.[0] ? (
                          <p className="mt-1 text-xs font-medium text-rose-700">
                            {fieldErrors.email[0]}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-semibold text-slate-800"
                        >
                          Telemóvel
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="912 345 678"
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2A44] focus:ring-2 focus:ring-[#0F2A44]/15 focus:outline-none"
                        />
                        {fieldErrors.phone?.[0] ? (
                          <p className="mt-1 text-xs font-medium text-rose-700">
                            {fieldErrors.phone[0]}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        Mensagem *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Indique o número aproximado de estabelecimentos, se pretende site próprio da autarquia ou apoio direto na montra nacional, e disponibilidade para demonstração ao vivo."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2A44] focus:ring-2 focus:ring-[#0F2A44]/15 focus:outline-none"
                      />
                      {fieldErrors.message?.[0] ? (
                        <p className="mt-1 text-xs font-medium text-rose-700">
                          {fieldErrors.message[0]}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          id="contact-rgpd"
                          name="rgpdConsent"
                          type="checkbox"
                          checked={rgpdConsent}
                          onChange={(e) => setRgpdConsent(e.target.checked)}
                          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0F2A44] focus:ring-[#0F2A44]"
                        />
                        <span className="text-xs leading-relaxed text-slate-600">
                          {block.rgpdLabel ||
                            'Li e aceito a Política de Privacidade (RGPD) e autorizo a Segjar Soluções, Lda a contactar-me.'}{' '}
                          <Link
                            href="/politica-de-privacidade"
                            className="font-semibold text-[#0F2A44] underline underline-offset-2"
                          >
                            Consultar Política de Privacidade
                          </Link>
                          .
                        </span>
                      </label>
                      {fieldErrors.rgpdConsent?.[0] ? (
                        <p className="mt-1.5 text-xs font-medium text-rose-700">
                          {fieldErrors.rgpdConsent[0]}
                        </p>
                      ) : null}
                    </div>

                    {serverError ? (
                      <div
                        role="alert"
                        className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
                      >
                        {serverError}
                      </div>
                    ) : null}

                    <button
                      type="submit"
                      disabled={submitting}
                      style={{ backgroundColor: 'var(--brand-accent-strong)' }}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>A submeter pedido...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>{block.submitLabel || 'Submeter Pedido'}</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
