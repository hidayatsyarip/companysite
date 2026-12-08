import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ProductCard } from '@/components/Cards'
import { CtaBand } from '@/components/CtaBand'
import { MediaImage } from '@/components/MediaImage'
import { RichText } from '@/components/RichText'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { asMedia, getHomePage, getProject, getSiteSettings, projectIcon } from '@/lib/cms'
import { href, whatsappLink } from '@/lib/utils'
import type { Media, Product } from '@/payload-types'

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const project = await getProject(locale, slug)
  if (!project) return {}
  const cover = asMedia(project.cover)
  return {
    title: project.title,
    description: project.summary ?? undefined,
    openGraph: cover?.url ? { images: [{ url: cover.url }] } : undefined,
    alternates: { languages: { id: `/id/projects/${slug}`, en: `/en/projects/${slug}` } },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const dict = getDictionary(locale)
  const [project, settings, home] = await Promise.all([
    getProject(locale, slug),
    getSiteSettings(locale),
    getHomePage(locale),
  ])
  if (!project) notFound()

  const gallery = (project.gallery ?? []).map(asMedia).filter((m): m is Media => !!m)
  const products = (project.productsUsed ?? []).filter(
    (p): p is Product => typeof p === 'object' && p._status === 'published',
  )
  const meta = [
    [dict.projects.client, project.client],
    [dict.projects.industry, project.industry],
    [dict.projects.location, project.location],
    [dict.projects.year, project.year],
  ].filter(([, v]) => v)

  return (
    <>
      <section className="bg-ink text-white">
        <div className="container-site pt-10 pb-12 lg:pt-14">
          <nav aria-label="Breadcrumb" className="mb-8 font-mono text-xs text-steel-400">
            <Link href={href(locale)} className="hover:text-white">Home</Link>
            <span className="mx-2" aria-hidden>/</span>
            <Link href={href(locale, '/projects')} className="hover:text-white">{dict.nav.projects}</Link>
          </nav>
          <h1 className="max-w-4xl text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">{project.title}</h1>
          {project.summary && <p className="mt-5 max-w-2xl text-lg text-steel-300">{project.summary}</p>}
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-6 sm:grid-cols-4">
            {meta.map(([label, value]) => (
              <div key={String(label)}>
                <dt className="font-mono text-xs tracking-wider text-steel-400 uppercase">{label}</dt>
                <dd className="mt-1 font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="container-site">
          <div className="relative aspect-[21/9] translate-y-12 overflow-hidden rounded border border-white/10">
            <MediaImage media={asMedia(project.cover)} fallbackIcon={projectIcon(project)} tone="dark" priority sizes="100vw" />
          </div>
        </div>
      </section>

      <section className="container-site pt-24 pb-16 lg:pb-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <RichText data={project.body} className="text-lg" />
          </div>
          {project.highlights && project.highlights.length > 0 && (
            <aside className="lg:col-span-4 lg:col-start-9">
              <dl className="divide-y divide-steel-200 rounded border border-steel-200 bg-white">
                {project.highlights.map((h, i) => (
                  <div key={h.id ?? i} className="p-6">
                    <dd className="font-display text-4xl font-extrabold text-accent">{h.value}</dd>
                    <dt className="mt-1 text-sm text-steel-600">{h.label}</dt>
                  </div>
                ))}
              </dl>
            </aside>
          )}
        </div>

        {gallery.length > 0 && (
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((img) => (
              <div key={img.id} className="relative aspect-[4/3] overflow-hidden rounded">
                <MediaImage media={img} sizes="(min-width: 1024px) 33vw, 50vw" />
              </div>
            ))}
          </div>
        )}
      </section>

      {products.length > 0 && (
        <section className="border-t border-steel-200 bg-white py-16">
          <div className="container-site">
            <h2 className="text-2xl font-bold sm:text-3xl">{dict.projects.productsUsed}</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} locale={locale} />
              ))}
            </div>
          </div>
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
