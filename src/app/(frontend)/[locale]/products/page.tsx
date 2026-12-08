import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ProductCard } from '@/components/Cards'
import { CtaBand } from '@/components/CtaBand'
import { PageHeader } from '@/components/PageHeader'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getCategories, getHomePage, getProducts, getSiteSettings } from '@/lib/cms'
import { cn, href, whatsappLink } from '@/lib/utils'

type Props = {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ category?: string }>
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const { category } = await searchParams
  const dict = getDictionary(locale)
  const current = category ? (await getCategories(locale)).find((c) => c.slug === category) : null
  return {
    title: current?.name ?? dict.products.title,
    description: current?.description ?? dict.products.intro,
    alternates: { languages: { id: '/id/products', en: '/en/products' } },
  }
}

export default async function ProductsPage({ params, searchParams }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const { category } = await searchParams
  const dict = getDictionary(locale)

  const [categories, settings, home] = await Promise.all([
    getCategories(locale),
    getSiteSettings(locale),
    getHomePage(locale),
  ])
  const current = categories.find((c) => c.slug === category) ?? null
  const products = await getProducts(locale, { categoryId: current?.id })

  const base = href(locale, '/products')
  const filters = [{ key: 'all', label: dict.products.all, to: base, active: !current }].concat(
    categories.map((c) => ({
      key: String(c.id),
      label: c.name,
      to: `${base}?category=${c.slug}`,
      active: current?.id === c.id,
    })),
  )

  return (
    <>
      <PageHeader
        crumbs={[{ href: href(locale), label: 'Home' }]}
        title={current?.name ?? dict.products.title}
        intro={current?.description ?? dict.products.intro}
      />

      <div className="sticky top-16 z-30 border-b border-steel-200 bg-paper/90 backdrop-blur-md lg:top-20">
        <nav className="container-site flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]" aria-label={dict.products.category}>
          {filters.map((f) => (
            <Link
              key={f.key}
              href={f.to}
              scroll={false}
              aria-current={f.active ? 'page' : undefined}
              className={cn(
                'shrink-0 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors',
                f.active
                  ? 'border-ink bg-ink text-white'
                  : 'border-steel-300 text-steel-700 hover:border-ink hover:text-ink',
              )}
            >
              {f.label}
            </Link>
          ))}
        </nav>
      </div>

      <section className="container-site py-12 lg:py-16">
        {products.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} locale={locale} />
            ))}
          </div>
        ) : (
          <p className="rounded border border-dashed border-steel-300 p-12 text-center text-steel-500">
            {dict.products.empty}
          </p>
        )}
      </section>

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
