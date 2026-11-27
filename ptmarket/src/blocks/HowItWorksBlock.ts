import type { Block } from 'payload'

export const HowItWorksBlock: Block = {
  slug: 'howItWorks',
  labels: {
    singular: 'Como Funciona (Modelo Misto)',
    plural: 'Secções Como Funciona',
  },
  fields: [
    {
      name: 'anchorId',
      label: 'Identificador de Âncora',
      type: 'text',
      defaultValue: 'solucoes',
    },
    {
      type: 'row',
      fields: [
        { name: 'eyebrow', label: 'Etiqueta Superior', type: 'text' },
        { name: 'title', label: 'Título da Secção', type: 'text', required: true },
      ],
    },
    {
      name: 'subtitle',
      label: 'Descrição Introdutória',
      type: 'textarea',
    },
    {
      name: 'steps',
      label: 'Pilares / Passos do Modelo Misto',
      labels: { singular: 'Passo', plural: 'Passos' },
      type: 'array',
      minRows: 1,
      maxRows: 4,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'stepNumber', label: 'Número (ex.: 01)', type: 'text', required: true },
            { name: 'badge', label: 'Etiqueta / Canal', type: 'text' },
            {
              name: 'icon',
              label: 'Ícone',
              type: 'select',
              defaultValue: 'globe',
              options: [
                { label: 'Globo / Montra Nacional', value: 'globe' },
                { label: 'Autarquia / Edifício Institucional', value: 'building' },
                { label: 'Selo / Patrocínio Certificado', value: 'award' },
                { label: 'Loja / Comércio Local', value: 'store' },
              ],
            },
          ],
        },
        { name: 'title', label: 'Título', type: 'text', required: true },
        { name: 'description', label: 'Descrição', type: 'textarea', required: true },
        {
          name: 'highlights',
          label: 'Pontos-Chave',
          labels: { singular: 'Ponto', plural: 'Pontos' },
          type: 'array',
          fields: [{ name: 'text', label: 'Texto', type: 'text', required: true }],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'architectureTitle', label: 'Título do Diagrama de Arquitetura', type: 'text' },
        { name: 'architectureSummary', label: 'Resumo do Fluxo Misto', type: 'textarea' },
      ],
    },
    {
      name: 'architectureImage',
      label: 'Ilustração / Diagrama da Arquitetura',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
