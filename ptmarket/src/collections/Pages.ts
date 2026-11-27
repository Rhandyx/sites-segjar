import type { CollectionConfig } from 'payload'
import { pageBlocks } from '../blocks'
import { safeRevalidatePath } from '../lib/revalidate'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: {
    singular: 'Página',
    plural: 'Páginas',
  },
  admin: {
    useAsTitle: 'title',
    group: 'Conteúdo',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    description:
      'Construa e reordene secções das páginas através de blocos modulares e configure os metadados de SEO.',
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    afterChange: [
      ({ doc }) => {
        safeRevalidatePath('/')
        if (doc?.slug && doc.slug !== 'home') {
          safeRevalidatePath(`/${doc.slug}`)
        }
      },
    ],
  },
  fields: [
    {
      name: 'title',
      label: 'Título da Página',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      label: 'Slug (URL)',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description:
          'Utilize "home" para a página inicial ou o caminho desejado (ex.: autarquias, lojistas).',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Construtor de Página',
          fields: [
            {
              name: 'layout',
              label: 'Blocos da Página',
              labels: {
                singular: 'Bloco',
                plural: 'Blocos',
              },
              type: 'blocks',
              blocks: pageBlocks,
            },
          ],
        },
        {
          label: 'SEO e Partilha',
          fields: [
            {
              name: 'seo',
              label: 'Metadados SEO',
              type: 'group',
              fields: [
                {
                  name: 'metaTitle',
                  label: 'Meta Title',
                  type: 'text',
                  admin: {
                    description: 'Recomendado até 60 caracteres para resultados Google.',
                  },
                },
                {
                  name: 'metaDescription',
                  label: 'Meta Description',
                  type: 'textarea',
                  admin: {
                    description: 'Resumo atrativo entre 120 e 160 caracteres.',
                  },
                },
                {
                  name: 'ogImage',
                  label: 'Imagem de Partilha (Open Graph)',
                  type: 'upload',
                  relationTo: 'media',
                },
                {
                  name: 'noIndex',
                  label: 'Ocultar dos motores de pesquisa (noindex)',
                  type: 'checkbox',
                  defaultValue: false,
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
