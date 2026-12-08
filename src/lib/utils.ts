import type { Locale } from '@/i18n/config'

export { clsx as cn } from 'clsx'

// Read at runtime (server only) so one Docker image works for any domain.
export const siteUrl = (process.env.SITE_URL || 'http://localhost:3000').replace(
  /\/$/,
  '',
)

/** Localised internal link, e.g. href('en', '/products') → "/en/products". */
export function href(locale: Locale, path = '/'): string {
  return `/${locale}${path === '/' ? '' : path}`
}

export function whatsappLink(number: string | null | undefined, message: string): string | null {
  const digits = (number ?? '').replace(/\D/g, '')
  if (!digits) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

export function pad(n: number): string {
  return String(n).padStart(2, '0')
}

/** "628211532734" → "+62 821-1532-734" (readable Indonesian mobile format). */
export function formatWhatsapp(number: string | null | undefined): string {
  const digits = (number ?? '').replace(/\D/g, '')
  if (!digits.startsWith('62')) return digits ? `+${digits}` : ''
  const rest = digits.slice(2)
  return `+62 ${[rest.slice(0, 3), rest.slice(3, 7), rest.slice(7)].filter(Boolean).join('-')}`
}
