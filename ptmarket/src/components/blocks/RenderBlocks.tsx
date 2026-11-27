import type { Page } from '@/payload-types'
import { BenefitsGridSection } from './BenefitsGridSection'
import { CommissionHighlightSection } from './CommissionHighlightSection'
import { ContactFormSection } from './ContactFormSection'
import { CtaBannerSection } from './CtaBannerSection'
import { FaqSection } from './FaqSection'
import { HeroSection } from './HeroSection'
import { HowItWorksSection } from './HowItWorksSection'
import { PricingSection } from './PricingSection'
import { RichTextSection } from './RichTextSection'
import { TestimonialsSection } from './TestimonialsSection'

export function RenderBlocks({
  blocks,
}: {
  blocks?: Page['layout'] | null
}) {
  if (!blocks || blocks.length === 0) {
    return null
  }

  return (
    <>
      {blocks.map((block, index) => {
        const key = `${block.blockType}-${block.id || index}`
        switch (block.blockType) {
          case 'hero':
            return <HeroSection key={key} {...block} />
          case 'howItWorks':
            return <HowItWorksSection key={key} {...block} />
          case 'commissionHighlight':
            return <CommissionHighlightSection key={key} {...block} />
          case 'pricing':
            return <PricingSection key={key} {...block} />
          case 'benefitsGrid':
            return <BenefitsGridSection key={key} {...block} />
          case 'testimonials':
            return <TestimonialsSection key={key} {...block} />
          case 'faq':
            return <FaqSection key={key} {...block} />
          case 'ctaBanner':
            return <CtaBannerSection key={key} {...block} />
          case 'richText':
            return <RichTextSection key={key} {...block} isFirstBlock={index === 0} />
          case 'contactForm':
            return <ContactFormSection key={key} {...block} />
          default:
            return null
        }
      })}
    </>
  )
}
