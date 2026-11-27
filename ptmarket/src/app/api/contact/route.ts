import { NextResponse } from 'next/server'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { sendContactEmail, sendTelegramAlert } from '@/lib/notifications'
import { checkRateLimit, getClientIp, hashIp } from '@/lib/rate-limit'
import { contactFormSchema } from '@/lib/validation/contact'

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request)
    const rate = checkRateLimit(clientIp)

    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Foram registados demasiados pedidos a partir deste endereço. Aguarde alguns minutos antes de tentar novamente.',
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(rate.retryAfterSeconds),
          },
        },
      )
    }

    let rawBody: unknown
    try {
      rawBody = await request.json()
    } catch {
      return NextResponse.json(
        { ok: false, error: 'Pedido inválido. Verifique os dados enviados.' },
        { status: 400 },
      )
    }

    // Campo honeypot anti-spam: responde sucesso silencioso sem gravar nem notificar
    if (
      rawBody &&
      typeof rawBody === 'object' &&
      'website' in rawBody &&
      typeof (rawBody as { website?: unknown }).website === 'string' &&
      (rawBody as { website: string }).website.trim().length > 0
    ) {
      return NextResponse.json({
        ok: true,
        message: 'Pedido submetido com sucesso.',
      })
    }

    const parsed = contactFormSchema.safeParse(rawBody)
    if (!parsed.success) {
      const flattened = parsed.error.flatten()
      return NextResponse.json(
        {
          ok: false,
          error: 'Existem campos inválidos no formulário. Verifique os avisos assinalados.',
          fieldErrors: flattened.fieldErrors,
        },
        { status: 400 },
      )
    }

    const data = parsed.data
    const ipDigest = hashIp(clientIp)
    const payload = await getPayload({ config: configPromise })

    // 1. Gravar sempre primeiro na coleção ContactSubmissions do Payload
    const created = await payload.create({
      collection: 'contact-submissions',
      overrideAccess: true,
      data: {
        status: 'novo',
        profile: data.profile,
        name: data.name,
        organization: data.organization,
        email: data.email,
        phone: data.phone || '',
        message: data.message,
        rgpdConsent: true,
        sourcePage: data.sourcePage || '/',
        emailSent: false,
        telegramSent: false,
        ipHash: ipDigest,
      },
    })

    // 2. Disparar notificações SMTP e Telegram em paralelo (sem bloquear o sucesso da gravação)
    const notificationPayload = {
      id: created.id,
      profile: data.profile,
      name: data.name,
      organization: data.organization,
      email: data.email,
      phone: data.phone || undefined,
      message: data.message,
      sourcePage: data.sourcePage || '/',
    }

    const [emailResult, telegramResult] = await Promise.allSettled([
      sendContactEmail(notificationPayload),
      sendTelegramAlert(notificationPayload),
    ])

    const emailSent = emailResult.status === 'fulfilled' && emailResult.value === true
    const telegramSent =
      telegramResult.status === 'fulfilled' && telegramResult.value === true

    if (emailSent || telegramSent) {
      await payload.update({
        collection: 'contact-submissions',
        id: created.id,
        overrideAccess: true,
        data: {
          emailSent,
          telegramSent,
        },
      })
    }

    return NextResponse.json(
      {
        ok: true,
        id: created.id,
        message:
          'Pedido submetido com sucesso. A equipa da Segjar Soluções / ptmarket.pt entrará em contacto brevemente.',
      },
      { status: 201 },
    )
  } catch (err) {
    console.error('[api/contact] Erro inesperado ao processar submissão:', err)
    return NextResponse.json(
      {
        ok: false,
        error:
          'Não foi possível processar o pedido neste momento. Tente novamente ou envie email para comercial@ptmarket.pt.',
      },
      { status: 500 },
    )
  }
}
