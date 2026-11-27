import Link from 'next/link'
import React, { Fragment } from 'react'

interface LexicalNode {
  type?: string
  tag?: string
  text?: string
  format?: number | string
  listType?: 'bullet' | 'number' | 'check'
  url?: string
  fields?: {
    url?: string
    newTab?: boolean
    linkType?: 'custom' | 'internal'
    doc?: { value?: { slug?: string } }
  }
  children?: LexicalNode[]
}

interface LexicalRoot {
  root?: LexicalNode
}

function renderTextWithFormat(text: string, format: number | string | undefined, key: string) {
  let content: React.ReactNode = text
  const fmt = typeof format === 'number' ? format : 0

  if (fmt & 16) {
    content = (
      <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] text-slate-900">
        {content}
      </code>
    )
  }
  if (fmt & 1) {
    content = <strong className="font-semibold text-slate-950">{content}</strong>
  }
  if (fmt & 2) {
    content = <em>{content}</em>
  }
  if (fmt & 4) {
    content = <span className="line-through">{content}</span>
  }
  if (fmt & 8) {
    content = <span className="underline">{content}</span>
  }

  return <Fragment key={key}>{content}</Fragment>
}

function renderNode(node: LexicalNode, key: string): React.ReactNode {
  if (!node) return null

  if (node.type === 'text') {
    return renderTextWithFormat(node.text || '', node.format, key)
  }

  if (node.type === 'linebreak') {
    return <br key={key} />
  }

  if (node.type === 'horizontalrule') {
    return <hr key={key} className="my-8 border-slate-200" />
  }

  const children = (node.children || []).map((child, idx) =>
    renderNode(child, `${key}-${idx}`),
  )

  switch (node.type) {
    case 'root':
      return <Fragment key={key}>{children}</Fragment>

    case 'paragraph': {
      const hasContent =
        (node.children || []).some(
          (c) => (c.text && c.text.trim().length > 0) || c.type !== 'text',
        ) || children.length > 0
      if (!hasContent) return null
      return (
        <p key={key} className="mb-5 leading-relaxed text-slate-700 last:mb-0">
          {children}
        </p>
      )
    }

    case 'heading': {
      const tag = node.tag || 'h2'
      if (tag === 'h1') {
        return (
          <h1
            key={key}
            className="mt-10 mb-4 font-display text-3xl font-bold tracking-tight text-slate-950 first:mt-0"
          >
            {children}
          </h1>
        )
      }
      if (tag === 'h2') {
        return (
          <h2
            key={key}
            className="mt-10 mb-4 font-display text-2xl font-bold tracking-tight text-[#0F2A44] first:mt-0"
          >
            {children}
          </h2>
        )
      }
      if (tag === 'h3') {
        return (
          <h3
            key={key}
            className="mt-7 mb-3 font-display text-xl font-semibold text-slate-900"
          >
            {children}
          </h3>
        )
      }
      return (
        <h4 key={key} className="mt-6 mb-2 font-display text-lg font-semibold text-slate-900">
          {children}
        </h4>
      )
    }

    case 'list': {
      if (node.listType === 'number') {
        return (
          <ol key={key} className="my-5 list-decimal space-y-2 pl-6 text-slate-700">
            {children}
          </ol>
        )
      }
      return (
        <ul key={key} className="my-5 list-disc space-y-2 pl-6 text-slate-700">
          {children}
        </ul>
      )
    }

    case 'listitem':
      return (
        <li key={key} className="leading-relaxed">
          {children}
        </li>
      )

    case 'quote':
      return (
        <blockquote
          key={key}
          className="my-6 rounded-r-xl border-l-4 border-[#0E9F6E] bg-emerald-50/60 px-5 py-4 text-slate-800 italic"
        >
          {children}
        </blockquote>
      )

    case 'link':
    case 'autolink': {
      const href =
        node.fields?.url ||
        node.url ||
        (node.fields?.doc?.value?.slug ? `/${node.fields.doc.value.slug}` : '#')
      const newTab = Boolean(node.fields?.newTab)
      const isExternal = href.startsWith('http://') || href.startsWith('https://')

      if (isExternal || newTab) {
        return (
          <a
            key={key}
            href={href}
            target={newTab ? '_blank' : undefined}
            rel={newTab ? 'noopener noreferrer' : undefined}
            className="font-medium text-[#0F2A44] underline decoration-[#0E9F6E]/60 underline-offset-4 transition-colors hover:text-[#097D56]"
          >
            {children}
          </a>
        )
      }

      return (
        <Link
          key={key}
          href={href}
          className="font-medium text-[#0F2A44] underline decoration-[#0E9F6E]/60 underline-offset-4 transition-colors hover:text-[#097D56]"
        >
          {children}
        </Link>
      )
    }

    default:
      return <Fragment key={key}>{children}</Fragment>
  }
}

export function LexicalRenderer({
  content,
  className = '',
}: {
  content: unknown
  className?: string
}) {
  if (!content || typeof content !== 'object') return null
  const root = (content as LexicalRoot).root
  if (!root) return null

  return <div className={`text-base ${className}`}>{renderNode(root, 'root')}</div>
}
