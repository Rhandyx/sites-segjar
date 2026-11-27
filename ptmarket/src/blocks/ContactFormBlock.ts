import type { Block } from 'payload'

export const ContactFormBlock: Block = {
  slug: 'contactForm',
  labels: {
    singular: 'Bloco de Formulário de Contacto',
    plural: 'Blocos de Formulário de Contacto',
  },
  fields: [
    {
      name: 'anchorId',
      label: 'Identificador de Âncora',
      type: 'text',
      defaultValue: 'contactos',
    },
    {
      type: 'row',
      fields: [
        { name: 'eyebrow', label: 'Etiqueta Superior', type: 'text' },
        { name: 'title', label: 'Título da Secção', type: 'text', required: true },
      ],
    },
    { name: 'description', label: 'Descrição Lateral', type: 'textarea', required: true },
    {
      name: 'highlights',
      label: 'Pontos de Garantia (Lateral)',
      labels: { singular: 'Ponto', plural: 'Pontos' },
      type: 'array',
      fields: [{ name: 'text', label: 'Texto', type: 'text', required: true }],
    },
    {
      type: 'row',
      fields: [
        { name: 'formTitle', label: 'Cabeçalho do Formulário', type: 'text', defaultValue: 'Pedir Demonstração ou Esclarecimento' },
        { name: 'submitLabel', label: 'Texto do Botão Submeter', type: 'text', defaultValue: 'Submeter Pedido' },
      ],
    },
    {
      name: 'rgpdLabel',
      label: 'Texto da Checkbox RGPD',
      type: 'text',
      defaultValue:
        'Li e aceito a Política de Privacidade (RGPD) e autorizo a Segjar Soluções, Lda a contactar-me para dar resposta a este pedido.',
    },
    {
      type: 'row',
      fields: [
        { name: 'successTitle', label: 'Título de Sucesso', type: 'text', defaultValue: 'Pedido registado com sucesso' },
        {
          name: 'successMessage',
          label: 'Mensagem de Confirmação',
          type: 'text',
          defaultValue:
            'A nossa equipa recebeu o seu contacto e responderá no prazo máximo de 1 dia útil.',
        },
      ],
    },
  ],
}
