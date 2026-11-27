import { z } from 'zod'

export const PROFILE_VALUES = [
  'camara-municipal',
  'junta-freguesia',
  'associacao-comercial',
  'lojista',
  'outro',
] as const

export type ContactProfile = (typeof PROFILE_VALUES)[number]

export const PROFILE_LABELS: Record<ContactProfile, string> = {
  'camara-municipal': 'Câmara Municipal',
  'junta-freguesia': 'Junta de Freguesia',
  'associacao-comercial': 'Associação Comercial',
  lojista: 'Lojista / Comerciante',
  outro: 'Outro',
}

export const contactFormSchema = z.object({
  profile: z.enum(PROFILE_VALUES, {
    errorMap: () => ({ message: 'Selecione um perfil válido.' }),
  }),
  name: z
    .string()
    .trim()
    .min(2, 'Indique o seu nome completo (mínimo 2 caracteres).')
    .max(120, 'O nome não pode exceder 120 caracteres.'),
  organization: z
    .string()
    .trim()
    .min(2, 'Indique a entidade, empresa ou concelho.')
    .max(160, 'A entidade ou concelho não pode exceder 160 caracteres.'),
  email: z
    .string()
    .trim()
    .email('Introduza um endereço de email válido.')
    .max(180, 'O email é demasiado longo.'),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => {
        if (!val || val.length === 0) return true
        const cleaned = val.replace(/[\s\-().]/g, '')
        return /^\+?\d{9,15}$/.test(cleaned)
      },
      { message: 'Introduza um número de telemóvel válido (mínimo 9 dígitos).' },
    ),
  message: z
    .string()
    .trim()
    .min(10, 'Escreva uma breve mensagem com pelo menos 10 caracteres.')
    .max(3000, 'A mensagem não pode exceder 3000 caracteres.'),
  rgpdConsent: z.literal(true, {
    errorMap: () => ({
      message: 'É obrigatório aceitar a Política de Privacidade (RGPD) para submeter o pedido.',
    }),
  }),
  website: z.string().optional(),
  sourcePage: z.string().max(200).optional(),
})

export type ContactFormInput = z.infer<typeof contactFormSchema>
