import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="rounded-full bg-slate-100 px-3.5 py-1 font-mono text-xs font-bold text-[#0F2A44]">
        Erro 404
      </span>
      <h1 className="mt-5 font-display text-3xl font-extrabold text-[#0F2A44] sm:text-4xl">
        Página não encontrada
      </h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">
        O endereço solicitado não existe ou foi movido. Pode regressar à página inicial ou
        contactar a equipa do ptmarket.pt.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          style={{ backgroundColor: 'var(--brand-accent-strong)' }}
          className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar à Página Inicial
        </Link>
        <Link
          href="/#contactos"
          className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F2A44] hover:bg-slate-50"
        >
          Contactar Equipa
        </Link>
      </div>
    </section>
  )
}
