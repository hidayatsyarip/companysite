import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CtaBand } from '@/components/CtaBand'
import { ProductIllustration } from '@/components/icons'
import { MediaImage } from '@/components/MediaImage'
import { PageHeader } from '@/components/PageHeader'
import { RichText } from '@/components/RichText'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { asMedia, getAboutPage, getHomePage, getSiteSettings } from '@/lib/cms'
import { href, pad, whatsappLink } from '@/lib/utils'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const about = await getAboutPage(locale)
  return {
    title: getDictionary(locale).nav.about,
    description: about.intro ?? undefined,
    alternates: { languages: { id: '/id/about', en: '/en/about' } },
  }
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const dict = getDictionary(locale)
  const [about, settings, home] = await Promise.all([
    getAboutPage(locale),
    getSiteSettings(locale),
    getHomePage(locale),
  ])
  const image = asMedia(about.image)

  return (
    <>
      <PageHeader crumbs={[{ href: href(locale), label: 'Home' }]} title={about.heading} intro={about.intro} />

      <section className="container-site py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded lg:sticky lg:top-28">
              {image ? (
                <MediaImage media={image} sizes="(min-width: 1024px) 40vw, 100vw" />
              ) : (
                <div className="blueprint absolute inset-0 flex items-center justify-center bg-ink text-steel-400">
                  <ProductIllustration icon="custom" className="w-3/4" />
                </div>
              )}
            </div>
          </div>
          <div className="lg:col-span-7">
            <RichText data={about.story} className="text-lg" />
            {about.facts && about.facts.length > 0 && (
              <dl className={`mt-12 grid grid-cols-2 gap-px ${about.facts.length === 3 ? 'sm:grid-cols-3' : ''} overflow-hidden rounded border border-steel-200 bg-steel-200`}>
                {about.facts.map((f, i) => (
                  <div key={f.id ?? i} className="flex flex-col-reverse bg-white p-6">
                    <dt className="mt-1 text-sm text-steel-600">{f.label}</dt>
                    <dd className="font-display text-3xl font-extrabold sm:text-4xl">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </section>

      {about.values && about.values.length > 0 && (
        <section className="bg-ink py-16 text-white lg:py-24">
          <div className="container-site">
            <p className="eyebrow text-steel-400">{dict.about.values}</p>
            <div className="mt-10 grid gap-px overflow-hidden rounded bg-white/10 md:grid-cols-2 lg:grid-cols-4">
              {about.values.map((v, i) => (
                <div key={v.id ?? i} className="bg-ink p-7">
                  <span className="font-mono text-sm text-accent-400">{pad(i + 1)}</span>
                  <h3 className="mt-5 text-xl font-bold">{v.title}</h3>
                  {v.text && <p className="mt-2 text-sm leading-relaxed text-steel-300">{v.text}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {about.capabilities && about.capabilities.length > 0 && (
        <section className="container-site py-16 lg:py-24">
          <h2 className="eyebrow text-steel-500">{dict.about.capabilities}</h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {about.capabilities.map((c, i) => (
              <li key={c.id ?? i} className="rounded-full border border-steel-300 bg-white px-5 py-2.5 font-medium">
                {c.name}
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaBand
        locale={locale}
        dict={dict}
        heading={home.cta?.heading}
        text={home.cta?.text}
        whatsapp={whatsappLink(settings.whatsapp, dict.cta.whatsappMessage)}
      />
    </>
  )
}
