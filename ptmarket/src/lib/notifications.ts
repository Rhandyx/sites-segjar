import nodemailer from 'nodemailer'
import { PROFILE_LABELS, type ContactProfile } from './validation/contact'

export interface ContactNotificationPayload {
  id: string | number
  profile: ContactProfile
  name: string
  organization: string
  email: string
  phone?: string
  message: string
  sourcePage?: string
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

/**
 * Envia notificação por email via SMTP configurado no .env.
 * Devolve true se o email for enviado com sucesso e false caso contrário (sem lançar exceção).
 */
export async function sendContactEmail(
  payload: ContactNotificationPayload,
): Promise<boolean> {
  const host = process.env.SMTP_HOST?.trim()
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS?.trim()
  const to = process.env.CONTACT_TO_EMAIL?.trim()

  if (!host || !user || !pass || !to) {
    return false
  }

  try {
    const port = Number(process.env.SMTP_PORT || '587')
    const secure = process.env.SMTP_SECURE === 'true' || port === 465
    const from = process.env.SMTP_FROM?.trim() || `ptmarket.pt <${user}>`
    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ptmarket.pt').replace(/\/$/, '')
    const profileLabel = PROFILE_LABELS[payload.profile] || payload.profile

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    })

    const html = `
      <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0F2A44; max-width: 640px; margin: 0 auto; border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden;">
        <div style="background: #0F2A44; color: #FFFFFF; padding: 24px 28px;">
          <p style="margin: 0 0 6px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #6EE7B7;">Novo Pedido de Contacto — ptmarket.pt</p>
          <h1 style="margin: 0; font-size: 20px; font-weight: 700;">${escapeHtml(profileLabel)} · ${escapeHtml(payload.organization)}</h1>
        </div>
        <div style="padding: 24px 28px; background: #FFFFFF;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; color: #475569; width: 150px;"><strong>Perfil:</strong></td><td style="padding: 8px 0;">${escapeHtml(profileLabel)}</td></tr>
            <tr><td style="padding: 8px 0; color: #475569;"><strong>Nome:</strong></td><td style="padding: 8px 0;">${escapeHtml(payload.name)}</td></tr>
            <tr><td style="padding: 8px 0; color: #475569;"><strong>Entidade / Concelho:</strong></td><td style="padding: 8px 0;">${escapeHtml(payload.organization)}</td></tr>
            <tr><td style="padding: 8px 0; color: #475569;"><strong>Email:</strong></td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(payload.email)}" style="color: #0F2A44;">${escapeHtml(payload.email)}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #475569;"><strong>Telemóvel:</strong></td><td style="padding: 8px 0;">${escapeHtml(payload.phone || 'Não indicado')}</td></tr>
          </table>
          <div style="margin-top: 18px; padding: 16px; background: #F8FAFC; border-left: 4px solid #0E9F6E; border-radius: 6px;">
            <p style="margin: 0 0 6px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #475569;">Mensagem</p>
            <p style="margin: 0; white-space: pre-wrap; line-height: 1.6; color: #0F2A44;">${escapeHtml(payload.message)}</p>
          </div>
          <div style="margin-top: 24px;">
            <a href="${escapeHtml(siteUrl)}/admin/collections/contact-submissions/${escapeHtml(String(payload.id))}" style="display: inline-block; background: #0E9F6E; color: #FFFFFF; text-decoration: none; font-weight: 600; padding: 11px 18px; border-radius: 8px; font-size: 14px;">Abrir pedido no painel /admin</a>
          </div>
        </div>
        <div style="background: #F8FAFC; padding: 14px 28px; font-size: 12px; color: #64748B; border-top: 1px solid #E2E8F0;">
          Segjar Soluções, Lda · Notificação automática enviada a partir de ${escapeHtml(payload.sourcePage || '/')}
        </div>
      </div>
    `

    await transporter.sendMail({
      from,
      to,
      replyTo: payload.email,
      subject: `[ptmarket.pt] Novo pedido (${profileLabel}): ${payload.organization} — ${payload.name}`,
      html,
    })

    return true
  } catch (err) {
    console.error('[contact/email] Falha ao enviar notificação SMTP:', err)
    return false
  }
}

/**
 * Envia alerta imediato para o Telegram se TELEGRAM_BOT_TOKEN e TELEGRAM_CHAT_ID estiverem configurados.
 */
export async function sendTelegramAlert(
  payload: ContactNotificationPayload,
): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim()
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim()

  if (!token || !chatId) {
    return false
  }

  try {
    const profileLabel = PROFILE_LABELS[payload.profile] || payload.profile
    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ptmarket.pt').replace(/\/$/, '')
    const text = [
      `<b>Novo pedido em ptmarket.pt</b>`,
      `<b>Perfil:</b> ${escapeHtml(profileLabel)}`,
      `<b>Entidade/Concelho:</b> ${escapeHtml(payload.organization)}`,
      `<b>Nome:</b> ${escapeHtml(payload.name)}`,
      `<b>Email:</b> ${escapeHtml(payload.email)}`,
      `<b>Telemóvel:</b> ${escapeHtml(payload.phone || 'Não indicado')}`,
      `<b>Mensagem:</b>\n${escapeHtml(payload.message.slice(0, 800))}`,
      `\n<a href="${escapeHtml(siteUrl)}/admin/collections/contact-submissions/${escapeHtml(String(payload.id))}">Ver no painel /admin</a>`,
    ].join('\n')

    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    })

    if (!response.ok) {
      const body = await response.text().catch(() => '')
      console.error('[contact/telegram] Resposta inesperada da API Telegram:', response.status, body)
      return false
    }

    return true
  } catch (err) {
    console.error('[contact/telegram] Falha ao enviar alerta Telegram:', err)
    return false
  }
}
