import type { Block } from 'payload'

export const CommissionHighlightBlock: Block = {
  slug: 'commissionHighlight',
  labels: {
    singular: 'Destaque Comparativo (0% Comissão)',
    plural: 'Destaques Comparativos',
  },
  fields: [
    {
      name: 'anchorId',
      label: 'Identificador de Âncora',
      type: 'text',
      defaultValue: 'autarquias',
    },
    {
      type: 'row',
      fields: [
        { name: 'eyebrow', label: 'Etiqueta Superior', type: 'text' },
        { name: 'title', label: 'Título', type: 'text', required: true },
      ],
    },
    { name: 'subtitle', label: 'Subtítulo', type: 'textarea' },
    {
      type: 'row',
      fields: [
        { name: 'oldRate', label: 'Comissão Riscada', type: 'text', defaultValue: '8%' },
        { name: 'newRate', label: 'Comissão Patrocinada', type: 'text', defaultValue: '0%' },
        { name: 'rateCaption', label: 'Legenda da Taxa', type: 'text' },
      ],
    },
    {
      name: 'highlights',
      label: 'Destaques de Co-Patrocínio e Relatórios',
      labels: { singular: 'Destaque', plural: 'Destaques' },
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'icon',
              label: 'Ícone',
              type: 'select',
              defaultValue: 'percent',
              options: [
                { label: 'Percentagem 0%', value: 'percent' },
                { label: 'Co-Patrocínio / Rede', value: 'layers' },
                { label: 'Relatórios Sem Dupla Contagem', value: 'barChart' },
                { label: 'Loja / Comércio Local', value: 'store' },
                { label: 'Faturação Certificada AT', value: 'fileCheck' },
                { label: 'Logística e Envios', value: 'truck' },
                { label: 'Segurança / Conformidade', value: 'shield' },
                { label: 'Cartão da Cidade QR', value: 'qrCode' },
              ],
            },
            { name: 'title', label: 'Título', type: 'text', required: true },
          ],
        },
        { name: 'description', label: 'Descrição', type: 'textarea', required: true },
      ],
    },
    {
      name: 'comparisonRows',
      label: 'Tabela Comparativa (Independente vs. Patrocinada)',
      labels: { singular: 'Linha Comparativa', plural: 'Linhas Comparativas' },
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'feature', label: 'Critério', type: 'text', required: true },
            { name: 'independentValue', label: 'Loja Independente', type: 'text', required: true },
            { name: 'sponsoredValue', label: 'Loja Patrocinada (Câmara / Junta)', type: 'text', required: true },
          ],
        },
      ],
    },
    {
      name: 'cta',
      label: 'Botão de Ação',
      type: 'group',
      fields: [
        { name: 'label', label: 'Texto', type: 'text' },
        { name: 'href', label: 'Ligação', type: 'text' },
      ],
    },
  ],
}
