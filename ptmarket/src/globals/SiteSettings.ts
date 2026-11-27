import type { GlobalConfig } from 'payload'
import { safeRevalidatePath } from '../lib/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Definições do Site',
  admin: {
    group: 'Definições e Navegação',
    description:
      'Logótipo, cores institucionais, contactos, dados fiscais da empresa, redes sociais e definições de conformidade.',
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
      type: 'tabs',
      tabs: [
        {
          label: 'Identidade e Marca',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'siteName',
                  label: 'Nome do Website / Marca',
                  type: 'text',
                  required: true,
                  defaultValue: 'ptmarket.pt',
                },
                {
                  name: 'tagline',
                  label: 'Subtítulo Institucional',
                  type: 'text',
                  defaultValue:
                    'Plataforma Portuguesa de Comércio Local e Marketplaces Municipais',
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'logo',
                  label: 'Logótipo Principal (Fundo Claro)',
                  type: 'upload',
                  relationTo: 'media',
                },
                {
                  name: 'logoLight',
                  label: 'Logótipo Alternativo (Fundo Escuro)',
                  type: 'upload',
                  relationTo: 'media',
                },
                {
                  name: 'favicon',
                  label: 'Favicon',
                  type: 'upload',
                  relationTo: 'media',
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'primaryColor',
                  label: 'Cor Primária (Hex)',
                  type: 'text',
                  required: true,
                  defaultValue: '#0F2A44',
                  admin: {
                    description: 'Por omissão: #0F2A44 (Azul-marinho institucional).',
                  },
                },
                {
                  name: 'accentColor',
                  label: 'Cor de Destaque (Hex)',
                  type: 'text',
                  required: true,
                  defaultValue: '#0E9F6E',
                  admin: {
                    description: 'Por omissão: #0E9F6E (Verde-esmeralda para poupança 0% e CTAs).',
                  },
                },
                {
                  name: 'backgroundColor',
                  label: 'Cor de Fundo Principal (Hex)',
                  type: 'text',
                  required: true,
                  defaultValue: '#FAFAFA',
                },
              ],
            },
          ],
        },
        {
          label: 'Empresa e Contactos',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'companyName',
                  label: 'Denominação Social',
                  type: 'text',
                  required: true,
                  defaultValue: 'Segjar Soluções, Lda',
                },
                {
                  name: 'nif',
                  label: 'NIPC / NIF',
                  type: 'text',
                  required: true,
                  defaultValue: '506925544',
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'email',
                  label: 'Email Comercial',
                  type: 'email',
                  required: true,
                  defaultValue: 'comercial@ptmarket.pt',
                },
                {
                  name: 'phone',
                  label: 'Telefone / Telemóvel',
                  type: 'text',
                  required: true,
                  defaultValue: '+351 220 000 000',
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'address',
                  label: 'Morada da Sede',
                  type: 'text',
                  required: true,
                  defaultValue: 'Av. da República, 1336, s/loja 7, 4430-192 Vila Nova de Gaia',
                },
                {
                  name: 'businessHours',
                  label: 'Horário de Atendimento',
                  type: 'text',
                  defaultValue: 'Dias úteis, das 09:00 às 18:00',
                },
              ],
            },
            {
              name: 'socialLinks',
              label: 'Redes Sociais e Portais do Ecossistema',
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
                      name: 'platform',
                      label: 'Plataforma',
                      type: 'select',
                      required: true,
                      options: [
                        { label: 'LinkedIn', value: 'linkedin' },
                        { label: 'Instagram', value: 'instagram' },
                        { label: 'Facebook', value: 'facebook' },
                        { label: 'YouTube', value: 'youtube' },
                        { label: 'Portal Institucional', value: 'website' },
                      ],
                    },
                    {
                      name: 'label',
                      label: 'Texto de Apresentação',
                      type: 'text',
                      required: true,
                    },
                    {
                      name: 'url',
                      label: 'URL',
                      type: 'text',
                      required: true,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Conformidade e Analítica',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'complaintsBookLabel',
                  label: 'Texto do Livro de Reclamações',
                  type: 'text',
                  defaultValue: 'Livro de Reclamações Eletrónico',
                },
                {
                  name: 'complaintsBookUrl',
                  label: 'URL do Livro de Reclamações Eletrónico',
                  type: 'text',
                  required: true,
                  defaultValue: 'https://www.livroreclamacoes.pt/Inicio/',
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'analyticsProvider',
                  label: 'Fornecedor de Analítica (Opcional)',
                  type: 'select',
                  defaultValue: 'none',
                  options: [
                    { label: 'Desativado', value: 'none' },
                    { label: 'Google Analytics 4 (GA4)', value: 'ga4' },
                    { label: 'Plausible Analytics', value: 'plausible' },
                  ],
                },
                {
                  name: 'googleAnalyticsId',
                  label: 'ID Google Analytics (G-XXXXXXXX)',
                  type: 'text',
                },
                {
                  name: 'plausibleDomain',
                  label: 'Domínio Plausible (ex.: ptmarket.pt)',
                  type: 'text',
                },
              ],
            },
            {
              name: 'cookieBannerTitle',
              label: 'Título do Banner de Cookies',
              type: 'text',
              defaultValue: 'Privacidade e Cookies',
            },
            {
              name: 'cookieBannerText',
              label: 'Texto do Banner de Cookies',
              type: 'textarea',
              defaultValue:
                'Utilizamos cookies estritamente necessários para o funcionamento seguro da plataforma e, mediante o seu consentimento, cookies de medição estatística para melhorar a experiência.',
            },
          ],
        },
      ],
    },
  ],
}
