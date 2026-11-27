import path from 'path'
import { fileURLToPath } from 'url'
import type { CollectionConfig } from 'payload'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: 'Ficheiro Multimédia',
    plural: 'Multimédia',
  },
  admin: {
    group: 'Conteúdo',
    description:
      'Carregue imagens com otimização automática e texto alternativo (alt) obrigatório para acessibilidade WCAG AA e SEO.',
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  upload: {
    staticDir: path.resolve(dirname, '../../media'),
    mimeTypes: ['image/*'],
    adminThumbnail: 'thumbnail',
    imageSizes: [
      {
        name: 'thumbnail',
        width: 400,
        height: 300,
        position: 'centre',
      },
      {
        name: 'card',
        width: 768,
        height: 512,
        position: 'centre',
      },
      {
        name: 'hero',
        width: 1440,
        height: 900,
        position: 'centre',
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      label: 'Texto Alternativo (Alt)',
      type: 'text',
      required: true,
      admin: {
        description:
          'Descreva brevemente a imagem para leitores de ecrã e motores de pesquisa.',
      },
    },
    {
      name: 'caption',
      label: 'Legenda (Opcional)',
      type: 'text',
    },
  ],
}
