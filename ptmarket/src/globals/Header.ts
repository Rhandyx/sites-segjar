import type { GlobalConfig } from 'payload'
import { safeRevalidatePath } from '../lib/revalidate'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Cabeçalho e Menu',
  admin: {
    group: 'Definições e Navegação',
    description:
      'Ligações do menu principal, ligação discreta da Área de Gestão e botão CTA de demonstração.',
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
      name: 'navItems',
      label: 'Ligações do Menu Principal',
      labels: {
        singular: 'Item do Menu',
        plural: 'Itens do Menu',
      },
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'label',
              label: 'Etiqueta',
              type: 'text',
              required: true,
            },
            {
              name: 'href',
              label: 'Ligação (URL ou Âncora)',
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
    {
      name: 'secondaryLink',
      label: 'Ligação Discreta (Área de Gestão)',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'label',
              label: 'Texto',
              type: 'text',
              defaultValue: 'Área de Gestão',
            },
            {
              name: 'href',
              label: 'URL',
              type: 'text',
              defaultValue: 'https://admin.ptmarket.pt',
            },
            {
              name: 'openInNewTab',
              label: 'Abrir num novo separador',
              type: 'checkbox',
              defaultValue: true,
            },
          ],
        },
      ],
    },
    {
      name: 'ctaButton',
      label: 'Botão Principal (CTA)',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'label',
              label: 'Texto do Botão',
              type: 'text',
              required: true,
              defaultValue: 'Pedir Demo',
            },
            {
              name: 'href',
              label: 'Ligação',
              type: 'text',
              required: true,
              defaultValue: '/#contactos',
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
}
