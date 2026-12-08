'use server'

import { getCMS } from '@/lib/cms'

export type QuoteState = { status: 'idle' | 'success' | 'invalid' | 'error' }

const sizes = ['micro', 'small', 'medium', 'enterprise'] as const
type Size = (typeof sizes)[number]

const text = (fd: FormData, key: string, max = 200) =>
  String(fd.get(key) ?? '')
    .trim()
    .slice(0, max)

export async function submitQuote(locale: string, _prev: QuoteState, fd: FormData): Promise<QuoteState> {
  // Honeypot: real visitors never see or fill this field.
  if (text(fd, 'website')) return { status: 'success' }

  const name = text(fd, 'name')
  const email = text(fd, 'email')
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { status: 'invalid' }

  const size = text(fd, 'companySize')

  try {
    const payload = await getCMS()
    await payload.create({
      collection: 'quote-requests',
      data: {
        name,
        email,
        company: text(fd, 'company'),
        phone: text(fd, 'phone', 40),
        companySize: (sizes as readonly string[]).includes(size) ? (size as Size) : undefined,
        product: text(fd, 'product'),
        quantity: text(fd, 'quantity', 100),
        message: text(fd, 'message', 5000),
        language: locale,
        status: 'new',
      },
    })
    return { status: 'success' }
  } catch (err) {
    console.error('Failed to save quote request', err)
    return { status: 'error' }
  }
}
