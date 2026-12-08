import type { MetadataRoute } from 'next'

import { locales } from '@/i18n/config'
import { getProducts, getProjects } from '@/lib/cms'
import { siteUrl } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, projects] = await Promise.all([getProducts('id'), getProjects('id')])
  const paths = [
    '',
    '/products',
    '/projects',
    '/about',
    '/contact',
    ...products.map((p) => `/products/${p.slug}`),
    ...projects.map((p) => `/projects/${p.slug}`),
  ]
  return paths.map((path) => ({
    url: `${siteUrl}/id${path}`,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])),
    },
  }))
}
