import type { Block } from 'payload'

export const TestimonialsBlock: Block = {
  slug: 'testimonials',
  labels: {
    singular: 'Testemunhos e Confiança',
    plural: 'Secções de Testemunhos',
  },
  fields: [
    {
      name: 'anchorId',
      label: 'Identificador de Âncora',
      type: 'text',
      defaultValue: 'confianca',
    },
    {
      type: 'row',
      fields: [
        { name: 'eyebrow', label: 'Etiqueta Superior', type: 'text' },
        { name: 'title', label: 'Título da Secção', type: 'text', required: true },
      ],
    },
    { name: 'subtitle', label: 'Subtítulo', type: 'textarea' },
    {
      name: 'metrics',
      label: 'Indicadores de Confiança',
      labels: { singular: 'Indicador', plural: 'Indicadores' },
      type: 'array',
      maxRows: 4,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'value', label: 'Valor', type: 'text', required: true },
            { name: 'label', label: 'Descrição', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'items',
      label: 'Cartões de Cenários / Testemunhos',
      labels: { singular: 'Testemunho', plural: 'Testemunhos' },
      type: 'array',
      fields: [
        { name: 'tag', label: 'Perfil / Contexto', type: 'text' },
        { name: 'quote', label: 'Citação / Caso de Uso', type: 'textarea', required: true },
        {
          type: 'row',
          fields: [
            { name: 'authorName', label: 'Nome / Perfil', type: 'text', required: true },
            { name: 'authorRole', label: 'Cargo', type: 'text', required: true },
            { name: 'entity', label: 'Entidade / Setor', type: 'text', required: true },
          ],
        },
      ],
    },
  ],
}
