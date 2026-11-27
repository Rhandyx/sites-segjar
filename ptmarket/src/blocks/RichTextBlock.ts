import type { Block } from 'payload'

export const RichTextBlock: Block = {
  slug: 'richText',
  labels: {
    singular: 'Bloco de Texto Rico',
    plural: 'Blocos de Texto Rico',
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
        { name: 'eyebrow', label: 'Etiqueta Superior (Opcional)', type: 'text' },
        { name: 'title', label: 'Título Opcional', type: 'text' },
        {
          name: 'maxWidth',
          label: 'Largura de Leitura',
          type: 'select',
          defaultValue: 'narrow',
          options: [
            { label: 'Editorial (Ideal para Textos Legais)', value: 'narrow' },
            { label: 'Larga (Secções Institucionais)', value: 'wide' },
          ],
        },
      ],
    },
    {
      name: 'content',
      label: 'Conteúdo Formatado',
      type: 'richText',
      required: true,
    },
  ],
}
