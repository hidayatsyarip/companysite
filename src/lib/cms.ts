import 'server-only'

import config from '@payload-config'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'

import type { Locale } from '@/i18n/config'
import type { ProductIcon } from '@/lib/productIcons'
import type { Category, Media, Product, Project } from '@/payload-types'

export const getCMS = cache(() => getPayload({ config }))

const published: Where = { _status: { equals: 'published' } }

export const getSiteSettings = cache(async (locale: Locale) => {
  const payload = await getCMS()
  return payload.findGlobal({ slug: 'site-settings', locale, depth: 1 })
})

export const getHomePage = cache(async (locale: Locale) => {
  const payload = await getCMS()
  return payload.findGlobal({ slug: 'home-page', locale, depth: 1 })
})

export const getAboutPage = cache(async (locale: Locale) => {
  const payload = await getCMS()
  return payload.findGlobal({ slug: 'about-page', locale, depth: 1 })
})

export const getCategories = cache(async (locale: Locale) => {
  const payload = await getCMS()
  const { docs } = await payload.find({
    collection: 'categories',
    locale,
    depth: 1,
    limit: 100,
    sort: 'order',
  })
  return docs
})

export const getProducts = cache(
  async (locale: Locale, opts: { categoryId?: number; featured?: boolean; limit?: number } = {}) => {
    const payload = await getCMS()
    const and: Where[] = [published]
    if (opts.categoryId) and.push({ category: { equals: opts.categoryId } })
    if (opts.featured) and.push({ featured: { equals: true } })
    const { docs } = await payload.find({
      collection: 'products',
      locale,
      depth: 1,
      limit: opts.limit ?? 200,
      sort: 'order',
      where: { and },
    })
    return docs
  },
)

export const getProduct = cache(async (locale: Locale, slug: string) => {
  const payload = await getCMS()
  const { docs } = await payload.find({
    collection: 'products',
    locale,
    depth: 1,
    limit: 1,
    where: { and: [published, { slug: { equals: slug } }] },
  })
  return docs[0] ?? null
})

export const getProjects = cache(
  async (locale: Locale, opts: { featured?: boolean; limit?: number } = {}) => {
    const payload = await getCMS()
    const and: Where[] = [published]
    if (opts.featured) and.push({ featured: { equals: true } })
    const { docs } = await payload.find({
      collection: 'projects',
      locale,
      depth: 2,
      limit: opts.limit ?? 100,
      sort: ['-year', 'createdAt'],
      where: { and },
    })
    return docs
  },
)

export const getProject = cache(async (locale: Locale, slug: string) => {
  const payload = await getCMS()
  const { docs } = await payload.find({
    collection: 'projects',
    locale,
    depth: 2,
    limit: 1,
    where: { and: [published, { slug: { equals: slug } }] },
  })
  return docs[0] ?? null
})

// ---- helpers for populated relationships ----

export function asMedia(value: number | Media | null | undefined): Media | null {
  return value && typeof value === 'object' ? value : null
}

export function asCategory(value: number | Category | null | undefined): Category | null {
  return value && typeof value === 'object' ? value : null
}

/** Drawing for a product without photos: its own choice, else its category's. */
export function productIcon(product: Product): ProductIcon | null | undefined {
  return product.icon ?? asCategory(product.category)?.icon
}

export function firstImage(product: Product): Media | null {
  return asMedia(product.images?.[0])
}

/** Line illustration for a project without photos: taken from its first product's category. */
export function projectIcon(project: Project): ProductIcon {
  const first = project.productsUsed?.find((p): p is Product => typeof p === 'object')
  return (first && productIcon(first)) ?? 'custom'
}

export function asProjects(values: (number | Project)[] | null | undefined): Project[] {
  return (values ?? []).filter((v): v is Project => typeof v === 'object')
}
