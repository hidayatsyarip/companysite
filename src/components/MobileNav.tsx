'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'

import { ArrowRight, Close, Menu } from './icons'
import { LanguageSwitcher } from './LanguageSwitcher'

export function MobileNav({
  links,
  dict,
  locale,
  quoteHref,
}: {
  links: { href: string; label: string }[]
  dict: Dictionary
  locale: Locale
  quoteHref: string
}) {
  const pathname = usePathname()
  // Remember which page the menu was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenOn(pathname)}
        className="grid size-10 place-items-center rounded border border-steel-300 lg:hidden"
        aria-label={dict.nav.menu}
        aria-expanded={open}
      >
        <Menu className="size-5" />
      </button>

      {/* Portal: the header's backdrop blur would otherwise clip this fixed overlay to the header */}
      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex flex-col bg-ink text-white lg:hidden"
            role="dialog"
            aria-modal
          >
            <div className="container-site flex h-16 items-center justify-between">
              <div className="rounded bg-white">
                <LanguageSwitcher locale={locale} />
              </div>
              <button
                type="button"
                onClick={() => setOpenOn(null)}
                className="grid size-10 place-items-center rounded border border-white/25"
                aria-label={dict.nav.close}
              >
                <Close className="size-5" />
              </button>
            </div>
            <nav className="container-site mt-6 flex-1">
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {links.map((link, i) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex items-center justify-between py-5 font-display text-2xl font-bold"
                    >
                      <span>
                        <span className="mr-4 font-mono text-xs text-accent-400">0{i + 1}</span>
                        {link.label}
                      </span>
                      <ArrowRight className="size-5 text-steel-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="container-site pb-8">
              <Link href={quoteHref} className="btn btn-primary w-full">
                {dict.nav.quote}
              </Link>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
