import type { Block } from 'payload'

export const BenefitsGridBlock: Block = {
  slug: 'benefitsGrid',
  labels: {
    singular: 'Grelha de Benefícios e Conformidade',
    plural: 'Grelhas de Benefícios',
  },
  fields: [
    {
      name: 'anchorId',
      label: 'Identificador de Âncora',
      type: 'text',
      defaultValue: 'conformidade',
    },
    {
      type: 'row',
      fields: [
        { name: 'eyebrow', label: 'Etiqueta Superior', type: 'text' },
        { name: 'title', label: 'Título da Secção', type: 'text', required: true },
      ],
    },
    { name: 'subtitle', label: 'Descrição Introdutória', type: 'textarea' },
    {
      type: 'row',
      fields: [
        {
          name: 'columns',
          label: 'Número de Colunas',
          type: 'select',
          defaultValue: '3',
          options: [
            { label: '2 Colunas', value: '2' },
            { label: '3 Colunas', value: '3' },
            { label: '4 Colunas', value: '4' },
          ],
        },
        {
          name: 'variant',
          label: 'Estilo de Fundo',
          type: 'select',
          defaultValue: 'light',
          options: [
            { label: 'Claro (#FAFAFA)', value: 'light' },
            { label: 'Branco com Cartões Destacados', value: 'tinted' },
          ],
        },
      ],
    },
    {
      name: 'items',
      label: 'Cartões de Benefício',
      labels: { singular: 'Benefício', plural: 'Benefícios' },
      type: 'array',
      minRows: 1,
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'icon',
              label: 'Ícone',
              type: 'select',
              defaultValue: 'shield',
              options: [
                { label: 'Escudo / Conformidade', value: 'shield' },
                { label: 'Pagamentos / Cartão Split', value: 'creditCard' },
                { label: 'Faturação / Documento AT', value: 'fileCheck' },
                { label: 'Auditoria / Registo Imutável', value: 'lock' },
                { label: 'QR Code / Cartão da Cidade', value: 'qrCode' },
                { label: 'Logística / Entrega', value: 'truck' },
                { label: 'Contratação Pública / Balança', value: 'landmark' },
                { label: 'Migração / Rapidez', value: 'zap' },
                { label: 'Co-Patrocínio / Camadas', value: 'layers' },
                { label: 'Globo / Expansão Ibérica', value: 'globe' },
                { label: 'Loja / Comércio Local', value: 'store' },
                { label: 'Selo / Prémio', value: 'award' },
                { label: 'Relatórios / Métricas', value: 'barChart' },
              ],
            },
            { name: 'badge', label: 'Etiqueta Curta (Opcional)', type: 'text' },
          ],
        },
        { name: 'title', label: 'Título', type: 'text', required: true },
        { name: 'description', label: 'Descrição', type: 'textarea', required: true },
      ],
    },
  ],
}
