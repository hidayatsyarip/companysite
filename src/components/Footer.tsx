import Link from 'next/link'

import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { href } from '@/lib/utils'
import type { Category, SiteSetting } from '@/payload-types'

import { Logo } from './Header'
import { Mail, MapPin, Phone } from './icons'

export function Footer({
  locale,
  dict,
  settings,
  categories,
}: {
  locale: Locale
  dict: Dictionary
  settings: SiteSetting
  categories: Category[]
}) {
  const social = (
    [
      ['Instagram', settings.instagram],
      ['LinkedIn', settings.linkedin],
      ['Facebook', settings.facebook],
      ['YouTube', settings.youtube],
      ['TikTok', settings.tiktok],
    ] as const
  ).filter(([, url]) => url)

  return (
    <footer className="bg-ink text-steel-300">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo settings={settings} inverted />
          {settings.footerText && <p className="mt-5 max-w-sm text-sm leading-relaxed">{settings.footerText}</p>}
          {social.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {social.map(([label, url]) => (
                <li key={label}>
                  <a href={url!} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-steel-400">{dict.nav.products}</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`${href(locale, '/products')}?category=${c.slug}`} className="hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="eyebrow text-steel-400">{dict.footer.navigate}</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li><Link href={href(locale, '/products')} className="hover:text-white">{dict.nav.products}</Link></li>
            <li><Link href={href(locale, '/projects')} className="hover:text-white">{dict.nav.projects}</Link></li>
            <li><Link href={href(locale, '/about')} className="hover:text-white">{dict.nav.about}</Link></li>
            <li><Link href={href(locale, '/contact')} className="hover:text-white">{dict.nav.contact}</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-steel-400">{dict.footer.contact}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {settings.address && (
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent-400" />
                <span className="whitespace-pre-line">{settings.address}</span>
              </li>
            )}
            {settings.phone && (
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent-400" />
                <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`} className="hover:text-white">{settings.phone}</a>
              </li>
            )}
            {settings.email && (
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent-400" />
                <a href={`mailto:${settings.email}`} className="hover:text-white">{settings.email}</a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-steel-500 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {settings.companyName}. {dict.footer.rights}
          </p>
          {settings.tagline && <p>{settings.tagline}</p>}
        </div>
      </div>
    </footer>
  )
}
