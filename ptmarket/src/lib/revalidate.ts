import { revalidatePath } from 'next/cache'

/**
 * Executa revalidatePath sem falhar quando invocado fora do contexto HTTP do Next.js (ex.: scripts de seed).
 */
export function safeRevalidatePath(path: string, type?: 'page' | 'layout'): void {
  try {
    if (type) {
      revalidatePath(path, type)
    } else {
      revalidatePath(path)
    }
  } catch {
    // Ignorado intencionalmente em execução CLI / seed
  }
}
