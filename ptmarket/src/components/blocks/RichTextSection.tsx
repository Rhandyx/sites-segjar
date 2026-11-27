import { LexicalRenderer } from '@/components/ui/LexicalRenderer'
import type { Page } from '@/payload-types'

type RichTextProps = Extract<
  NonNullable<Page['layout']>[number],
  { blockType: 'richText' }
> & {
  isFirstBlock?: boolean
}

export function RichTextSection({ isFirstBlock, ...block }: RichTextProps) {
  const widthClass = block.maxWidth === 'wide' ? 'max-w-5xl' : 'max-w-3xl'
  const HeadingTag = isFirstBlock ? 'h1' : 'h2'

  return (
    <section
      id={block.anchorId || undefined}
      className="bg-white py-12 sm:py-16"
    >
      <div className={`mx-auto px-4 sm:px-6 lg:px-8 ${widthClass}`}>
        {block.eyebrow ? (
          <p className="mb-2 text-xs font-bold tracking-wider text-[#065F46] uppercase">
            {block.eyebrow}
          </p>
        ) : null}
        {block.title ? (
          <HeadingTag className="mb-6 font-display text-2xl font-extrabold tracking-tight text-[#0F2A44] sm:text-3xl">
            {block.title}
          </HeadingTag>
        ) : null}
        <LexicalRenderer content={block.content} />
      </div>
    </section>
  )
}
