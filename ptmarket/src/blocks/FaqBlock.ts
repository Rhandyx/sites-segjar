import type { Block } from 'payload'

export const FaqBlock: Block = {
  slug: 'faq',
  labels: {
    singular: 'FAQ em Acordeão',
    plural: 'Secções FAQ',
  },
  fields: [
    {
      name: 'anchorId',
      label: 'Identificador de Âncora',
      type: 'text',
      defaultValue: 'faq',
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
      name: 'enableCategoryFilter',
      label: 'Permitir filtro por perfil (Autarquias / Lojistas)',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'items',
      label: 'Perguntas Frequentes',
      labels: { singular: 'Pergunta', plural: 'Perguntas' },
      type: 'array',
      minRows: 1,
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'category',
              label: 'Categoria',
              type: 'select',
              defaultValue: 'geral',
              options: [
                { label: 'Autarquias e Associações', value: 'autarquias' },
                { label: 'Lojistas e Fiscalidade', value: 'lojistas' },
                { label: 'Geral e Técnica', value: 'geral' },
              ],
            },
            { name: 'question', label: 'Pergunta', type: 'text', required: true },
          ],
        },
        { name: 'answer', label: 'Resposta', type: 'textarea', required: true },
      ],
    },
  ],
}
