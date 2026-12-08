import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Clock, Mail, MapPin, Phone, WhatsApp } from '@/components/icons'
import { PageHeader } from '@/components/PageHeader'
import { QuoteForm } from '@/components/QuoteForm'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getProducts, getSiteSettings } from '@/lib/cms'
import { formatWhatsapp, href, whatsappLink } from '@/lib/utils'

import { submitQuote } from './actions'

type Props = {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ product?: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const dict = getDictionary(locale)
  return {
    title: dict.contact.title,
    description: dict.contact.intro,
    alternates: { languages: { id: '/id/contact', en: '/en/contact' } },
  }
}

export default async function ContactPage({ params, searchParams }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const { product } = await searchParams
  const dict = getDictionary(locale)
  const t = dict.contact
  const [settings, products] = await Promise.all([getSiteSettings(locale), getProducts(locale)])
  const wa = whatsappLink(settings.whatsapp, dict.cta.whatsappMessage)

  const items = [
    settings.phone && {
      icon: Phone,
      label: t.phone,
      value: settings.phone,
      link: `tel:${settings.phone.replace(/[^\d+]/g, '')}`,
    },
    wa && { icon: WhatsApp, label: 'WhatsApp', value: formatWhatsapp(settings.whatsapp), link: wa },
    settings.email && { icon: Mail, label: t.email, value: settings.email, link: `mailto:${settings.email}` },
    settings.address && { icon: MapPin, label: t.address, value: settings.address },
    settings.openingHours && { icon: Clock, label: t.hours, value: settings.openingHours },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; link?: string }[]

  return (
    <>
      <PageHeader crumbs={[{ href: href(locale), label: 'Home' }]} title={t.title} intro={t.intro} />
      <section className="container-site py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="relative lg:col-span-8">
            <QuoteForm
              action={submitQuote.bind(null, locale)}
              t={t}
              products={products.map((p) => p.name)}
              defaultProduct={product}
            />
          </div>
          <aside className="lg:col-span-4">
            <h2 className="eyebrow text-steel-500">{t.info}</h2>
            <ul className="mt-6 space-y-6">
              {items.map((item) => (
                <li key={item.label} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded bg-ink text-white">
                    <item.icon className="size-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs tracking-wider text-steel-500 uppercase">{item.label}</p>
                    {item.link ? (
                      <a
                        href={item.link}
                        className="mt-0.5 block font-semibold hover:text-accent-600"
                        {...(item.link.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 font-semibold whitespace-pre-line">{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        {settings.mapEmbedUrl?.startsWith('https://') && (
          <div className="mt-14 aspect-[16/7] min-h-72 overflow-hidden rounded border border-steel-200">
            <iframe
              src={settings.mapEmbedUrl}
              title={t.address}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full grayscale-[40%]"
            />
          </div>
        )}
      </section>
    </>
  )
}
