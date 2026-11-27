import type { Block } from 'payload'

export const CtaBannerBlock: Block = {
  slug: 'ctaBanner',
  labels: {
    singular: 'Banner CTA de Conversão',
    plural: 'Banners CTA',
  },
  fields: [
    {
      name: 'anchorId',
      label: 'Identificador de Âncora',
      type: 'text',
    },
    {
      type: 'row',
      fields: [
        { name: 'eyebrow', label: 'Etiqueta Superior', type: 'text' },
        {
          name: 'theme',
          label: 'Tema Visual',
          type: 'select',
          defaultValue: 'navy',
          options: [
            { label: 'Azul-Marinho Institucional (#0F2A44)', value: 'navy' },
            { label: 'Esmeralda Profundo', value: 'emerald' },
            { label: 'Claro com Borda', value: 'light' },
          ],
        },
      ],
    },
    { name: 'title', label: 'Título', type: 'text', required: true },
    { name: 'description', label: 'Descrição', type: 'textarea', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'primaryCta',
          label: 'Botão Principal',
          type: 'group',
          fields: [
            { name: 'label', label: 'Texto', type: 'text', required: true },
            { name: 'href', label: 'Ligação', type: 'text', required: true },
            { name: 'openInNewTab', label: 'Abrir em novo separador', type: 'checkbox', defaultValue: false },
          ],
        },
        {
          name: 'secondaryCta',
          label: 'Botão Secundário (Opcional)',
          type: 'group',
          fields: [
            { name: 'label', label: 'Texto', type: 'text' },
            { name: 'href', label: 'Ligação', type: 'text' },
            { name: 'openInNewTab', label: 'Abrir em novo separador', type: 'checkbox', defaultValue: true },
          ],
        },
      ],
    },
  ],
}
