import type { Block } from 'payload'

export const PricingBlock: Block = {
  slug: 'pricing',
  labels: {
    singular: 'Tabela de Planos e Preços',
    plural: 'Tabelas de Planos e Preços',
  },
  fields: [
    {
      name: 'anchorId',
      label: 'Identificador de Âncora',
      type: 'text',
      defaultValue: 'precos',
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
      name: 'tabs',
      label: 'Separadores de Destinatários',
      labels: { singular: 'Separador', plural: 'Separadores' },
      type: 'array',
      minRows: 1,
      maxRows: 3,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'tabId', label: 'ID do Separador (ex.: entidades-publicas)', type: 'text', required: true },
            { name: 'tabLabel', label: 'Etiqueta do Separador', type: 'text', required: true },
          ],
        },
        { name: 'tabDescription', label: 'Descrição do Separador', type: 'textarea' },
        {
          name: 'plans',
          label: 'Planos / Pacotes',
          labels: { singular: 'Plano', plural: 'Planos' },
          type: 'array',
          minRows: 1,
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'name', label: 'Nome do Plano', type: 'text', required: true },
                { name: 'badge', label: 'Selo / Destaque (ex.: Mais Escolhido)', type: 'text' },
                { name: 'highlighted', label: 'Destacar Cartão', type: 'checkbox', defaultValue: false },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'price', label: 'Preço Principal', type: 'text', required: true },
                { name: 'pricePeriod', label: 'Periodicidade / Condição', type: 'text' },
              ],
            },
            { name: 'description', label: 'Descrição Resumida', type: 'textarea', required: true },
            {
              name: 'features',
              label: 'Funcionalidades Incluídas',
              labels: { singular: 'Funcionalidade', plural: 'Funcionalidades' },
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'text', label: 'Texto', type: 'text', required: true },
                    { name: 'included', label: 'Incluído', type: 'checkbox', defaultValue: true },
                  ],
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'ctaLabel', label: 'Texto do Botão', type: 'text', required: true },
                { name: 'ctaHref', label: 'Ligação do Botão', type: 'text', required: true },
              ],
            },
            { name: 'legalNote', label: 'Nota de Enquadramento / CCP / Escalões', type: 'text' },
          ],
        },
      ],
    },
    {
      name: 'footnote',
      label: 'Nota de Rodapé da Secção de Preços',
      type: 'textarea',
    },
  ],
}
