import type { Metadata } from 'next'
import { Archivo, Inter, JetBrains_Mono } from 'next/font/google'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { asMedia, getCategories, getSiteSettings } from '@/lib/cms'
import { siteUrl, whatsappLink } from '@/lib/utils'

import '../globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
  axes: ['wdth'],
})
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono-face', display: 'swap' })

type Props = { children: ReactNode; params: Promise<{ locale: string }> }

// Pages read the CMS on each request: always fresh, and the image builds without a database.
export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const settings = await getSiteSettings(locale)
  const og = asMedia(settings.ogImage)
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.tagline ? `${settings.companyName} — ${settings.tagline}` : settings.companyName,
      template: `%s | ${settings.companyName}`,
    },
    description: settings.metaDescription ?? undefined,
    openGraph: {
      siteName: settings.companyName,
      locale: locale === 'id' ? 'id_ID' : 'en_US',
      type: 'website',
      images: og?.url ? [{ url: og.url }] : undefined,
    },
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const dict = getDictionary(locale)
  const [settings, categories] = await Promise.all([getSiteSettings(locale), getCategories(locale)])

  return (
    <html lang={locale} className={`${inter.variable} ${archivo.variable} ${mono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <Header locale={locale} dict={dict} settings={settings} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} dict={dict} settings={settings} categories={categories} />
        <WhatsAppButton link={whatsappLink(settings.whatsapp, dict.cta.whatsappMessage)} label={dict.cta.whatsapp} />
      </body>
    </html>
  )
}
