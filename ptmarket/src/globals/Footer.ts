import type { GlobalConfig } from 'payload'
import { safeRevalidatePath } from '../lib/revalidate'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Rodapé',
  admin: {
    group: 'Definições e Navegação',
    description:
      'Texto institucional, colunas de navegação, selos de conformidade, páginas legais e Livro de Reclamações Eletrónico.',
  },
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  hooks: {
    afterChange: [
      () => {
        safeRevalidatePath('/', 'layout')
      },
    ],
  },
  fields: [
    {
      name: 'institutionalText',
      label: 'Texto Institucional',
      type: 'textarea',
      required: true,
      defaultValue:
        'O ptmarket.pt é a plataforma tecnológica portuguesa para marketplaces municipais, Bairros Comerciais Digitais e digitalização do comércio de proximidade, operada pela Segjar Soluções, Lda.',
    },
    {
      name: 'columns',
      label: 'Colunas de Ligações',
      labels: {
        singular: 'Coluna',
        plural: 'Colunas',
      },
      type: 'array',
      maxRows: 4,
      fields: [
        {
          name: 'title',
          label: 'Título da Coluna',
          type: 'text',
          required: true,
        },
        {
          name: 'links',
          label: 'Ligações',
          labels: {
            singular: 'Ligação',
            plural: 'Ligações',
          },
          type: 'array',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'label',
                  label: 'Texto',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'href',
                  label: 'URL',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'openInNewTab',
                  label: 'Abrir num novo separador',
                  type: 'checkbox',
                  defaultValue: false,
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'badges',
      label: 'Selos de Confiança e Parceiros Tecnológicos',
      labels: {
        singular: 'Selo',
        plural: 'Selos',
      },
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'label',
              label: 'Título do Selo',
              type: 'text',
              required: true,
            },
            {
              name: 'sublabel',
              label: 'Detalhe',
              type: 'text',
            },
          ],
        },
      ],
    },
    {
      name: 'legalLinks',
      label: 'Páginas Legais',
      labels: {
        singular: 'Ligação Legal',
        plural: 'Ligações Legais',
      },
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'label',
              label: 'Texto',
              type: 'text',
              required: true,
            },
            {
              name: 'href',
              label: 'URL',
              type: 'text',
              required: true,
            },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'showComplaintsBook',
          label: 'Apresentar selo do Livro de Reclamações Eletrónico',
          type: 'checkbox',
          defaultValue: true,
        },
        {
          name: 'copyrightText',
          label: 'Texto de Direitos de Autor',
          type: 'text',
          defaultValue: '© 2026 Segjar Soluções, Lda (NIPC 506925544). Todos os direitos reservados.',
        },
      ],
    },
  ],
}
