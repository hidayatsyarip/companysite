import { NextResponse, type NextRequest } from 'next/server'

import { defaultLocale, isLocale, locales, type Locale } from './i18n/config'

// Sends visitors without a language prefix (e.g. "/products") to "/id/products" or "/en/products".
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const first = pathname.split('/')[1]
  if (isLocale(first)) return NextResponse.next()

  // Behind the reverse proxy, request.nextUrl holds the internal address (127.0.0.1:5004),
  // so build the redirect from the domain and scheme the visitor actually used.
  const proto =
    request.headers.get('x-forwarded-proto')?.split(',')[0].trim() ??
    request.nextUrl.protocol.replace(':', '')
  const host =
    request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? request.nextUrl.host
  const target = `/${preferredLocale(request)}${pathname === '/' ? '' : pathname}${request.nextUrl.search}`
  return NextResponse.redirect(new URL(target, `${proto}://${host}`))
}

function preferredLocale(request: NextRequest): Locale {
  const cookie = request.cookies.get('NEXT_LOCALE')?.value
  if (isLocale(cookie)) return cookie
  const accept = request.headers.get('accept-language') ?? ''
  for (const part of accept.split(',')) {
    const code = part.split(';')[0].trim().slice(0, 2).toLowerCase()
    if ((locales as readonly string[]).includes(code)) return code as Locale
  }
  return defaultLocale
}

export const config = {
  // Skip the CMS, API routes, Next internals and any file with an extension.
  matcher: ['/((?!admin|api|_next|.*\\..*).*)'],
}
