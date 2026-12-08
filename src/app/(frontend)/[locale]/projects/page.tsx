import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ProjectCard } from '@/components/Cards'
import { CtaBand } from '@/components/CtaBand'
import { PageHeader } from '@/components/PageHeader'
import { isLocale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { getHomePage, getProjects, getSiteSettings } from '@/lib/cms'
import { href, whatsappLink } from '@/lib/utils'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const dict = getDictionary(locale)
  return {
    title: dict.projects.title,
    description: dict.projects.intro,
    alternates: { languages: { id: '/id/projects', en: '/en/projects' } },
  }
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const dict = getDictionary(locale)
  const [projects, settings, home] = await Promise.all([
    getProjects(locale),
    getSiteSettings(locale),
    getHomePage(locale),
  ])

  return (
    <>
      <PageHeader crumbs={[{ href: href(locale), label: 'Home' }]} title={dict.projects.title} intro={dict.projects.intro} />
      <section className="container-site py-14 lg:py-20">
        {projects.length > 0 ? (
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.id} project={p} locale={locale} />
            ))}
          </div>
        ) : (
          <p className="rounded border border-dashed border-steel-300 p-12 text-center text-steel-500">
            {dict.projects.empty}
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
