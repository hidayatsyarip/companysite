'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { locales, type Locale } from '@/i18n/config'
import { cn } from '@/lib/utils'

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const rest = pathname.split('/').slice(2).join('/')

  return (
    <div className="flex items-center rounded border border-steel-300 p-0.5 font-mono text-xs">
      {locales.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest ? `/${rest}` : ''}`}
          hrefLang={l}
          aria-current={l === locale ? 'true' : undefined}
          onClick={() => {
            document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`
          }}
          className={cn(
            'rounded-sm px-2 py-1 uppercase transition-colors',
            l === locale ? 'bg-ink text-white' : 'text-steel-600 hover:text-ink',
          )}
        >
          {l}
        </Link>
      ))}
    </div>
  )
}
