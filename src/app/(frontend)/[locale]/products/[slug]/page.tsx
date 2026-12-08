import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ProductCard } from '@/components/Cards'
import { Gallery } from '@/components/Gallery'
import { ArrowRight, Check, WhatsApp } from '@/components/icons'
import { RichText } from '@/components/RichText'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { asCategory, asMedia, firstImage, getProduct, getProducts, getSiteSettings, productIcon } from '@/lib/cms'
import { href, whatsappLink } from '@/lib/utils'
import type { Media } from '@/payload-types'

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const product = await getProduct(locale, slug)
  if (!product) return {}
  const image = firstImage(product)
  return {
    title: product.name,
    description: product.summary ?? undefined,
    openGraph: image?.url ? { images: [{ url: image.url }] } : undefined,
    alternates: { languages: { id: `/id/products/${slug}`, en: `/en/products/${slug}` } },
  }
}

export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const dict = getDictionary(locale)

  const [product, settings] = await Promise.all([getProduct(locale, slug), getSiteSettings(locale)])
  if (!product) notFound()

  const category = asCategory(product.category)
  const images = (product.images ?? []).map(asMedia).filter((m): m is Media => !!m)
  const related = category
    ? (await getProducts(locale, { categoryId: category.id })).filter((p) => p.id !== product.id).slice(0, 4)
    : []
  const wa = whatsappLink(settings.whatsapp, `${dict.cta.whatsappProduct} ${product.name}`)

  return (
    <>
      <section className="container-site pt-8 pb-16 lg:pt-12 lg:pb-24">
        <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-steel-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href={href(locale)} className="hover:text-ink">Home</Link></li>
            <li aria-hidden>/</li>
            <li><Link href={href(locale, '/products')} className="hover:text-ink">{dict.nav.products}</Link></li>
            {category && (
              <>
                <li aria-hidden>/</li>
                <li>
                  <Link href={`${href(locale, '/products')}?category=${category.slug}`} className="hover:text-ink">
                    {category.name}
                  </Link>
                </li>
              </>
            )}
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Gallery images={images} fallbackIcon={productIcon(product)} />
          </div>

          <div className="lg:col-span-5">
            {category && <p className="eyebrow text-steel-500">{category.name}</p>}
            <h1 className="mt-4 text-3xl leading-[1.08] font-extrabold sm:text-4xl lg:text-5xl">{product.name}</h1>
            {product.summary && <p className="mt-5 text-lg leading-relaxed text-steel-600">{product.summary}</p>}

            <dl className="mt-8 divide-y divide-steel-200 border-y border-steel-200 text-sm">
              {product.segments && product.segments.length > 0 && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-steel-500">{dict.products.idealFor}</dt>
                  <dd className="flex flex-wrap justify-end gap-1.5">
                    {product.segments.map((s) => (
                      <span key={s} className="rounded-sm bg-steel-100 px-2 py-0.5 font-medium">
                        {dict.segments[s]}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
              {product.minOrder && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-steel-500">{dict.products.minOrder}</dt>
                  <dd className="font-medium">{product.minOrder}</dd>
                </div>
              )}
              {product.customizable && (
                <div className="flex items-center gap-2 py-3 font-medium">
                  <Check className="size-4 text-accent" />
                  {dict.products.customizable}
                </div>
              )}
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href={`${href(locale, '/contact')}?product=${encodeURIComponent(product.name)}`}
                className="btn btn-primary flex-1"
              >
                {dict.products.askQuote}
                <ArrowRight className="size-4" />
              </Link>
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline flex-1">
                  <WhatsApp className="size-5 text-[#25D366]" />
                  {dict.products.askWhatsapp}
                </a>
              )}
            </div>

            {product.features && product.features.length > 0 && (
              <div className="mt-10">
                <h2 className="eyebrow text-steel-500">{dict.products.features}</h2>
                <ul className="mt-4 space-y-2.5">
                  {product.features.map((f, i) => (
                    <li key={f.id ?? i} className="flex gap-3 text-[0.9375rem]">
                      <Check className="mt-0.5 size-5 shrink-0 text-accent" />
                      {f.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {product.specs && product.specs.length > 0 && (
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold">{dict.products.specs}</h2>
              <table className="mt-5 w-full overflow-hidden rounded border border-steel-200 bg-white text-sm">
                <tbody>
                  {product.specs.map((s, i) => (
                    <tr key={s.id ?? i} className="border-b border-steel-200 last:border-0">
                      <th scope="row" className="w-2/5 bg-steel-50 px-4 py-3 text-left font-mono text-xs font-normal tracking-wide text-steel-500 uppercase">
                        {s.label}
                      </th>
                      <td className="px-4 py-3 font-medium">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {product.description && (
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold">{dict.products.description}</h2>
              <RichText data={product.description} className="mt-5 max-w-2xl" />
            </div>
          )}
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-steel-200 bg-white py-16 lg:py-20">
          <div className="container-site">
            <h2 className="text-2xl font-bold sm:text-3xl">{dict.products.related}</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
