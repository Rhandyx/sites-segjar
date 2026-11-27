import crypto from 'crypto'
import type { NextRequest } from 'next/server'

interface RateEntry {
  timestamps: number[]
}

const WINDOW_MS = 15 * 60 * 1000 // 15 minutos
const MAX_REQUESTS = 5

const globalForRateLimit = globalThis as unknown as {
  __ptmarketRateLimit?: Map<string, RateEntry>
}

const rateStore =
  globalForRateLimit.__ptmarketRateLimit ?? new Map<string, RateEntry>()

if (!globalForRateLimit.__ptmarketRateLimit) {
  globalForRateLimit.__ptmarketRateLimit = rateStore
}

/**
 * Extrai o endereço IP do cliente a partir dos cabeçalhos de proxy ou ligação direta.
 */
export function getClientIp(request: NextRequest | Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim()
    if (first) return first
  }
  const realIp = request.headers.get('x-real-ip')
  if (realIp) return realIp.trim()
  const cfIp = request.headers.get('cf-connecting-ip')
  if (cfIp) return cfIp.trim()
  return '127.0.0.1'
}

/**
 * Cria um resumo criptográfico irreversível do IP para registo seguro sem guardar dados pessoais em claro.
 */
export function hashIp(ip: string): string {
  return crypto
    .createHash('sha256')
    .update(`${ip}:${process.env.PAYLOAD_SECRET || 'ptmarket'}`)
    .digest('hex')
    .slice(0, 16)
}

/**
 * Limita pedidos por IP usando janela deslizante em memória.
 */
export function checkRateLimit(key: string): {
  allowed: boolean
  retryAfterSeconds: number
  remaining: number
} {
  const now = Date.now()
  const cutoff = now - WINDOW_MS

  // Limpeza periódica para evitar crescimento ilimitado em memória
  if (rateStore.size > 500) {
    for (const [entryKey, entry] of rateStore.entries()) {
      const valid = entry.timestamps.filter((ts) => ts > cutoff)
      if (valid.length === 0) {
        rateStore.delete(entryKey)
      } else {
        entry.timestamps = valid
      }
    }
  }

  const existing = rateStore.get(key)
  const validTimestamps = existing
    ? existing.timestamps.filter((ts) => ts > cutoff)
    : []

  if (validTimestamps.length >= MAX_REQUESTS) {
    const oldest = validTimestamps[0] ?? now
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000))
    rateStore.set(key, { timestamps: validTimestamps })
    return {
      allowed: false,
      retryAfterSeconds,
      remaining: 0,
    }
  }

  validTimestamps.push(now)
  rateStore.set(key, { timestamps: validTimestamps })

  return {
    allowed: true,
    retryAfterSeconds: 0,
    remaining: Math.max(0, MAX_REQUESTS - validTimestamps.length),
  }
}
