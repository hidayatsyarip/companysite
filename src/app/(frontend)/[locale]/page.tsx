import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CategoryCard, ProductCard, ProjectCard } from '@/components/Cards'
import { CtaBand } from '@/components/CtaBand'
import { ArrowRight, Building, Check, ProductIllustration, Store } from '@/components/icons'
import { MediaImage } from '@/components/MediaImage'
import { SectionHeading } from '@/components/SectionHeading'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import {
  asCategory,
  asMedia,
  getCategories,
  getHomePage,
  getProducts,
  getProjects,
  getSiteSettings,
} from '@/lib/cms'
import { cn, href, pad, whatsappLink } from '@/lib/utils'
import type { Product } from '@/payload-types'

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const dict = getDictionary(locale)

  const [home, settings, categories, allProducts, featured, projects] = await Promise.all([
    getHomePage(locale),
    getSiteSettings(locale),
    getCategories(locale),
    getProducts(locale),
    getProducts(locale, { featured: true, limit: 4 }),
    getProjects(locale, { featured: true, limit: 3 }),
  ])

  // Editors pick and order these on the Home Page; fall back to products ticked "Featured".
  const picked = (home.featuredProducts ?? []).filter(
    (p): p is Product => typeof p === 'object' && p._status === 'published',
  )
  const mostRequested = picked.length > 0 ? picked : featured

  const countByCategory = new Map<number, number>()
  for (const p of allProducts) {
    const id = asCategory(p.category)?.id ?? (p.category as number)
    countByCategory.set(id, (countByCategory.get(id) ?? 0) + 1)
  }

  const { hero, stats, segments, process, industries, cta } = home
  const heroImage = asMedia(hero?.image)
  const wa = whatsappLink(settings.whatsapp, dict.cta.whatsappMessage)

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="blueprint pointer-events-none absolute inset-0 text-white" aria-hidden />
        <div className="container-site relative grid items-center gap-12 pt-14 pb-12 lg:grid-cols-12 lg:pt-24 lg:pb-20">
          <div className="lg:col-span-6">
            {hero?.eyebrow && <p className="eyebrow text-steel-300">{hero.eyebrow}</p>}
            <h1 className="mt-6 text-4xl leading-[1.02] font-extrabold [font-stretch:110%] sm:text-5xl lg:text-[4.25rem]">
              {hero?.heading}
            </h1>
            {hero?.subheading && (
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel-300">{hero.subheading}</p>
            )}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={href(locale, '/contact')} className="btn btn-primary">
                {dict.cta.quote}
                <ArrowRight className="size-4" />
              </Link>
              <Link href={href(locale, '/products')} className="btn btn-outline-light">
                {dict.home.viewAllProducts}
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative aspect-[5/4] overflow-hidden rounded border border-white/10">
              {heroImage ? (
                <MediaImage media={heroImage} priority sizes="(min-width: 1024px) 50vw, 100vw" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-steel-900/60">
                  <ProductIllustration icon="racking" className="w-[82%] text-steel-300 [--illo-accent:var(--color-accent-400)]" />
                </div>
              )}
            </div>
            {/* technical-drawing annotations */}
            <div className="pointer-events-none absolute -bottom-3 left-0 right-0 hidden items-center gap-2 font-mono text-[0.6875rem] text-steel-400 sm:flex" aria-hidden>
              <span className="h-px flex-1 bg-steel-600" />
              <span>W 2400 mm</span>
              <span className="h-px flex-1 bg-steel-600" />
            </div>
            <span className="absolute top-4 right-4 rounded-sm bg-accent px-2 py-1 font-mono text-[0.6875rem] tracking-wider uppercase" aria-hidden>
              {dict.home.badge}
            </span>
          </div>
        </div>

        {stats && stats.length > 0 && (
          <div className="relative border-t border-white/10">
            <dl className={cn('container-site grid grid-cols-2', stats.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4')}>
              {stats.map((s, i) => (
                <div
                  key={s.id ?? i}
                  className={cn(
                    'flex flex-col-reverse py-8 pr-4',
                    i % 2 === 1 && 'border-l border-white/10 pl-6',
                    i >= 2 && 'border-t border-white/10 lg:border-t-0',
                    i === 2 && 'lg:border-l lg:pl-6',
                  )}
                >
                  <dt className="mt-1 text-sm text-steel-400">{s.label}</dt>
                  <dd className="font-display text-3xl font-extrabold text-white sm:text-4xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>

      {/* ---------------- Categories ---------------- */}
      <section className="container-site py-20 lg:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading index="01" eyebrow={dict.home.categoriesEyebrow} heading={dict.home.categoriesHeading} />
          <Link href={href(locale, '/products')} className="btn btn-outline shrink-0 self-start md:self-auto">
            {dict.home.viewAllProducts}
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded border border-steel-200 bg-steel-200 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <CategoryCard
              key={c.id}
              category={c}
              index={i}
              count={countByCategory.get(c.id) ?? 0}
              locale={locale}
              dict={dict}
            />
          ))}
          {/* Fill the last row so the grid never ends with an empty cell */}
          {categories.length % 4 !== 0 && (
            <Link
              href={href(locale, '/contact')}
              className="group relative flex flex-col justify-between overflow-hidden bg-accent p-6 text-white transition-colors hover:bg-accent-600"
            >
              <div className="blueprint pointer-events-none absolute inset-0 text-white opacity-50" aria-hidden />
              <h3 className="relative text-2xl leading-tight font-bold">{dict.home.customTileTitle}</h3>
              <div className="relative mt-10">
                <p className="text-sm text-white/85">{dict.home.customTileText}</p>
                <span className="mt-4 flex items-center gap-2 text-sm font-semibold">
                  {dict.home.customTileCta}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* ---------------- Segments ---------------- */}
      {segments?.heading && (
        <section className="border-y border-steel-200 bg-white py-20 lg:py-28">
          <div className="container-site">
            <SectionHeading
              index="02"
              eyebrow={dict.home.segmentsEyebrow}
              heading={segments.heading}
              text={segments.subheading}
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {(
                [
                  ['enterprise', segments.enterprise, Building, true],
                  ['sme', segments.sme, Store, false],
                ] as const
              ).map(([key, seg, Icon, dark]) => (
                <div
                  key={key}
                  className={cn(
                    'relative flex flex-col overflow-hidden rounded p-8 lg:p-10',
                    dark ? 'bg-ink text-white' : 'border-2 border-ink bg-paper',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className={cn('grid size-12 place-items-center rounded', dark ? 'bg-white/10' : 'bg-ink text-white')}>
                      <Icon className="size-6" />
                    </span>
                    <span className={cn('font-mono text-xs tracking-wider uppercase', dark ? 'text-steel-400' : 'text-steel-500')}>
                      {dict.segments[key]}
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl font-bold sm:text-3xl">{seg?.title}</h3>
                  {seg?.text && (
                    <p className={cn('mt-3 leading-relaxed', dark ? 'text-steel-300' : 'text-steel-600')}>{seg.text}</p>
                  )}
                  {seg?.points && seg.points.length > 0 && (
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {seg.points.map((p, i) => (
                        <li key={p.id ?? i} className="flex gap-2.5 text-sm">
                          <Check className={`mt-0.5 size-4 shrink-0 ${dark ? 'text-accent-400' : 'text-accent'}`} />
                          {p.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- Featured products ---------------- */}
      {mostRequested.length > 0 && (
        <section className="container-site py-20 lg:py-28">
          <SectionHeading index="03" eyebrow={dict.home.featuredEyebrow} heading={dict.home.featuredHeading} />
          <div
            className={cn(
              'mt-12 grid gap-5 sm:grid-cols-2',
              mostRequested.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4',
            )}
          >
            {mostRequested.map((p) => (
              <ProductCard key={p.id} product={p} locale={locale} />
            ))}
          </div>
        </section>
      )}

      {/* ---------------- Process ---------------- */}
      {process?.steps && process.steps.length > 0 && (
        <section className="relative overflow-hidden bg-steel-900 py-20 text-white lg:py-28">
          <div className="blueprint pointer-events-none absolute inset-0 text-white" aria-hidden />
          <div className="container-site relative">
            <SectionHeading index="04" eyebrow={dict.home.processEyebrow} heading={process.heading} dark />
            <ol className="mt-14 grid gap-px overflow-hidden rounded bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {process.steps.map((step, i) => (
                <li key={step.id ?? i} className="bg-steel-900 p-7">
                  <span className="font-mono text-sm text-accent-400">{pad(i + 1)}</span>
                  <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                  {step.text && <p className="mt-2 text-sm leading-relaxed text-steel-300">{step.text}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ---------------- Projects ---------------- */}
      {projects.length > 0 && (
        <section className="container-site py-20 lg:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading index="05" eyebrow={dict.home.projectsEyebrow} heading={dict.home.projectsHeading} />
            <Link href={href(locale, '/projects')} className="btn btn-outline shrink-0 self-start md:self-auto">
              {dict.home.viewAllProjects}
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} locale={locale} />
            ))}
          </div>
        </section>
      )}

      {/* ---------------- Industries ---------------- */}
      {industries?.items && industries.items.length > 0 && (
        <section className="border-y border-steel-200 bg-white py-12">
          <div className="container-site mb-6">
            <p className="eyebrow text-steel-500">{industries.heading ?? dict.home.industriesEyebrow}</p>
          </div>
          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <ul className="animate-marquee flex w-max gap-12 [animation:marquee_40s_linear_infinite]">
              {[...industries.items, ...industries.items].map((item, i) => (
                <li
                  key={i}
                  aria-hidden={i >= industries.items!.length}
                  className="flex items-center gap-12 font-display text-2xl font-bold whitespace-nowrap text-steel-700 sm:text-3xl"
                >
                  {item.name}
                  <span className="size-2 bg-accent" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand locale={locale} dict={dict} heading={cta?.heading} text={cta?.text} whatsapp={wa} />
    </>
  )
}
