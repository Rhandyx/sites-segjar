import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'Utilizador',
    plural: 'Utilizadores',
  },
  admin: {
    useAsTitle: 'email',
    group: 'Administração',
    defaultColumns: ['name', 'email', 'role', 'updatedAt'],
  },
  auth: true,
  fields: [
    {
      name: 'name',
      label: 'Nome Completo',
      type: 'text',
      required: true,
      defaultValue: 'Administrador',
    },
    {
      name: 'role',
      label: 'Perfil de Acesso',
      type: 'select',
      required: true,
      defaultValue: 'admin',
      options: [
        { label: 'Administrador', value: 'admin' },
        { label: 'Editor de Conteúdo', value: 'editor' },
      ],
    },
  ],
}
