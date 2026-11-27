import type { Block } from 'payload'

export const HeroBlock: Block = {
  slug: 'hero',
  labels: {
    singular: 'Secção Hero (Topo)',
    plural: 'Secções Hero',
  },
  fields: [
    {
      name: 'anchorId',
      label: 'Identificador de Âncora (Opcional)',
      type: 'text',
      defaultValue: 'topo',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'eyebrow',
          label: 'Etiqueta Superior',
          type: 'text',
        },
        {
          name: 'title',
          label: 'Título Principal (H1)',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'subtitle',
      label: 'Subtítulo / Proposta de Valor',
      type: 'textarea',
      required: true,
    },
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
          label: 'Botão Secundário',
          type: 'group',
          fields: [
            { name: 'label', label: 'Texto', type: 'text' },
            { name: 'href', label: 'Ligação', type: 'text' },
            { name: 'openInNewTab', label: 'Abrir em novo separador', type: 'checkbox', defaultValue: true },
          ],
        },
      ],
    },
    {
      name: 'trustPills',
      label: 'Indicadores Rápidos de Confiança',
      labels: { singular: 'Indicador', plural: 'Indicadores' },
      type: 'array',
      maxRows: 6,
      fields: [
        {
          name: 'text',
          label: 'Texto',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'showcaseBadge',
      label: 'Cartão Visual — Etiqueta',
      type: 'text',
      defaultValue: 'Gestão Simples e Centralizada',
    },
    {
      name: 'showcaseTitle',
      label: 'Cartão Visual — Título',
      type: 'text',
      defaultValue: 'Portal Municipal + Montra Nacional',
    },
    {
      name: 'showcaseSubtitle',
      label: 'Cartão Visual — Descrição',
      type: 'text',
      defaultValue: 'MB WAY e Multibanco direto ao IBAN · Faturação AT automática · Cartão da Cidade QR',
    },
    {
      name: 'showcaseStats',
      label: 'Cartão Visual — Métricas (máx. 3)',
      labels: { singular: 'Métrica', plural: 'Métricas' },
      type: 'array',
      maxRows: 3,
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
      name: 'heroImage',
      label: 'Imagem Opcional do Hero',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
