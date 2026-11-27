import type { CollectionConfig } from 'payload'

export const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',
  labels: {
    singular: 'Pedido de Contacto',
    plural: 'Pedidos de Contacto',
  },
  admin: {
    useAsTitle: 'name',
    group: 'CRM e Contactos',
    defaultColumns: ['name', 'organization', 'profile', 'status', 'createdAt'],
    description:
      'Todos os pedidos submetidos através do formulário do website ficam registados aqui com estado e notas internas.',
  },
  access: {
    create: ({ req }) => Boolean(req.user),
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'status',
      label: 'Estado do Pedido',
      type: 'select',
      required: true,
      defaultValue: 'novo',
      options: [
        { label: 'Novo', value: 'novo' },
        { label: 'Em Análise', value: 'em-analise' },
        { label: 'Respondido', value: 'respondido' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'internalNotes',
      label: 'Notas Internas',
      type: 'textarea',
      admin: {
        position: 'sidebar',
        description: 'Registo interno da equipa comercial (não visível publicamente).',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'profile',
          label: 'Perfil do Contacto',
          type: 'select',
          required: true,
          options: [
            { label: 'Câmara Municipal', value: 'camara-municipal' },
            { label: 'Junta de Freguesia', value: 'junta-freguesia' },
            { label: 'Associação Comercial', value: 'associacao-comercial' },
            { label: 'Lojista / Comerciante', value: 'lojista' },
            { label: 'Outro', value: 'outro' },
          ],
        },
        {
          name: 'name',
          label: 'Nome',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'organization',
          label: 'Entidade / Concelho',
          type: 'text',
          required: true,
        },
        {
          name: 'email',
          label: 'Email',
          type: 'email',
          required: true,
        },
        {
          name: 'phone',
          label: 'Telemóvel',
          type: 'text',
        },
      ],
    },
    {
      name: 'message',
      label: 'Mensagem',
      type: 'textarea',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'rgpdConsent',
          label: 'Consentimento RGPD Aceite',
          type: 'checkbox',
          required: true,
          defaultValue: false,
          admin: {
            readOnly: true,
          },
        },
        {
          name: 'sourcePage',
          label: 'Página de Origem',
          type: 'text',
          admin: {
            readOnly: true,
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'emailSent',
          label: 'Email Enviado',
          type: 'checkbox',
          defaultValue: false,
          admin: {
            readOnly: true,
          },
        },
        {
          name: 'telegramSent',
          label: 'Alerta Telegram Enviado',
          type: 'checkbox',
          defaultValue: false,
          admin: {
            readOnly: true,
          },
        },
        {
          name: 'ipHash',
          label: 'Identificador IP (Hash)',
          type: 'text',
          admin: {
            readOnly: true,
          },
        },
      ],
    },
  ],
}
