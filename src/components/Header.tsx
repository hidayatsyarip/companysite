import Image from 'next/image'
import Link from 'next/link'

import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { asMedia } from '@/lib/cms'
import { href } from '@/lib/utils'
import type { SiteSetting } from '@/payload-types'

import { LanguageSwitcher } from './LanguageSwitcher'
import { MobileNav } from './MobileNav'
import { NavLinks } from './NavLinks'

export function Logo({ settings, inverted }: { settings: SiteSetting; inverted?: boolean }) {
  const custom = asMedia(inverted ? settings.logoOnDark : null) ?? asMedia(settings.logo)
  const src = custom?.url ?? (inverted ? '/brand/logo-white.png' : '/brand/logo.png')
  const width = custom?.width ?? 256
  const height = custom?.height ?? 100
  return (
    <span className="flex items-center gap-2 sm:gap-3">
      <Image
        src={src}
        alt={settings.showCompanyName === false ? settings.companyName : ''}
        width={width}
        height={height}
        className="h-6 w-auto sm:h-8 lg:h-9"
        priority
      />
      {settings.showCompanyName !== false && (
        <span
          className={`font-display text-[0.9375rem] leading-none font-extrabold tracking-tight whitespace-nowrap uppercase sm:text-lg ${inverted ? 'text-white' : 'text-accent'}`}
        >
          {settings.companyName}
        </span>
      )}
    </span>
  )
}

export function Header({
  locale,
  dict,
  settings,
}: {
  locale: Locale
  dict: Dictionary
  settings: SiteSetting
}) {
  const links = [
    { href: href(locale, '/products'), label: dict.nav.products },
    { href: href(locale, '/projects'), label: dict.nav.projects },
    { href: href(locale, '/about'), label: dict.nav.about },
    { href: href(locale, '/contact'), label: dict.nav.contact },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-steel-200/80 bg-paper/85 backdrop-blur-md">
      <div className="container-site flex h-16 items-center justify-between gap-3 lg:h-20">
        <Link href={href(locale)} className="shrink-0" aria-label={settings.companyName}>
          <Logo settings={settings} />
        </Link>

        <nav className="hidden lg:block" aria-label="Main">
          <NavLinks links={links} />
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LanguageSwitcher locale={locale} />
          </div>
          <Link href={href(locale, '/contact')} className="btn btn-primary hidden min-h-10! sm:inline-flex">
            {dict.nav.quote}
          </Link>
          <MobileNav links={links} dict={dict} locale={locale} quoteHref={href(locale, '/contact')} />
        </div>
      </div>
    </header>
  )
}
