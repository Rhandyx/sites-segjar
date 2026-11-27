import type { CollectionConfig } from 'payload'
import { safeRevalidatePath } from '../lib/revalidate'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: {
    singular: 'Notícia / Artigo',
    plural: 'Notícias e Artigos',
  },
  admin: {
    useAsTitle: 'title',
    group: 'Conteúdo',
    defaultColumns: ['title', 'category', 'status', 'publishedAt'],
    description: 'Artigos institucionais e guias práticos para posicionamento orgânico (SEO).',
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
        safeRevalidatePath('/noticias')
        if (doc?.slug) {
          safeRevalidatePath(`/noticias/${doc.slug}`)
        }
      },
    ],
  },
  fields: [
    {
      name: 'title',
      label: 'Título do Artigo',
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
      },
    },
    {
      name: 'status',
      label: 'Estado de Publicação',
      type: 'select',
      required: true,
      defaultValue: 'published',
      options: [
        { label: 'Publicado', value: 'published' },
        { label: 'Rascunho', value: 'draft' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'category',
      label: 'Categoria',
      type: 'select',
      required: true,
      defaultValue: 'autarquias',
      options: [
        { label: 'Autarquias e Bairros Digitais', value: 'autarquias' },
        { label: 'Comércio Local', value: 'comercio-local' },
        { label: 'Legislação e CCP', value: 'legislacao-ccp' },
        { label: 'Pagamentos e Fiscalidade', value: 'pagamentos-fiscalidade' },
        { label: 'Plataforma', value: 'plataforma' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishedAt',
      label: 'Data de Publicação',
      type: 'date',
      required: true,
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayOnly',
          displayFormat: 'dd/MM/yyyy',
        },
      },
    },
    {
      name: 'readingTime',
      label: 'Tempo de Leitura (minutos)',
      type: 'number',
      required: true,
      defaultValue: 5,
      min: 1,
      max: 60,
      admin: {
        position: 'sidebar',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'authorName',
          label: 'Autor',
          type: 'text',
          required: true,
          defaultValue: 'Equipa Editorial ptmarket.pt',
        },
        {
          name: 'authorRole',
          label: 'Função / Departamento',
          type: 'text',
          defaultValue: 'Segjar Soluções, Lda',
        },
      ],
    },
    {
      name: 'coverImage',
      label: 'Imagem de Capa',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'excerpt',
      label: 'Resumo Introdutório',
      type: 'textarea',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Conteúdo do Artigo',
          fields: [
            {
              name: 'content',
              label: 'Corpo do Artigo',
              type: 'richText',
              required: true,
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
                },
                {
                  name: 'metaDescription',
                  label: 'Meta Description',
                  type: 'textarea',
                },
                {
                  name: 'ogImage',
                  label: 'Imagem de Partilha (Open Graph)',
                  type: 'upload',
                  relationTo: 'media',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
