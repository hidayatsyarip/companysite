/**
 * Fills the CMS with bilingual sample content.
 *   npm run seed            → only runs on an empty catalogue
 *   SEED_FORCE=1 npm run seed → deletes existing categories, products & projects first
 */
import { getPayload } from 'payload'

import config from '../payload.config'
import { aboutPage, categories, homePage, products, projects, siteSettings } from './content'

type Obj = Record<string, unknown>

/**
 * Array rows are shared between languages; only their fields are translated.
 * To save the English version into the *same* rows we copy the row ids from the
 * Indonesian document onto the English data.
 */
function withIds<T>(source: unknown, target: T): T {
  if (Array.isArray(target)) {
    const src = Array.isArray(source) ? source : []
    return target.map((item, i) => {
      const row = src[i] as Obj | undefined
      return item && typeof item === 'object' ? { ...withIds(row, item), id: row?.id } : item
    }) as T
  }
  if (target && typeof target === 'object' && !('root' in (target as Obj))) {
    const src = (source ?? {}) as Obj
    return Object.fromEntries(
      Object.entries(target as Obj).map(([k, v]) => [k, withIds(src[k], v)]),
    ) as T
  }
  return target
}

const payload = await getPayload({ config })
const force = process.argv.includes('--force') || process.env.SEED_FORCE === '1'

const existing = await payload.count({ collection: 'products' })
if (existing.totalDocs > 0 && !force) {
  payload.logger.warn('Products already exist — skipping seed. Run `SEED_FORCE=1 npm run seed` to replace them.')
  process.exit(0)
}

for (const collection of ['projects', 'products', 'categories'] as const) {
  await payload.delete({ collection, where: { id: { exists: true } } })
}

// ---- Categories ----
const categoryIds = new Map<string, number>()
for (const [i, c] of categories.entries()) {
  const doc = await payload.create({
    collection: 'categories',
    locale: 'id',
    data: { ...c.id, slug: c.slug, icon: c.icon as never, order: i },
  })
  await payload.update({ collection: 'categories', id: doc.id, locale: 'en', data: c.en })
  categoryIds.set(c.slug, doc.id)
}
payload.logger.info(`Seeded ${categories.length} categories`)

// ---- Products ----
const productIds = new Map<string, number>()
for (const [i, p] of products.entries()) {
  const doc = await payload.create({
    collection: 'products',
    locale: 'id',
    draft: false,
    data: {
      ...p.id,
      slug: p.slug,
      category: categoryIds.get(p.category)!,
      icon: p.icon,
      featured: !!p.featured,
      segments: p.segments,
      customizable: true,
      order: i,
      _status: 'published',
    },
  })
  await payload.update({
    collection: 'products',
    id: doc.id,
    locale: 'en',
    data: { ...withIds(doc, p.en), _status: 'published' },
  })
  productIds.set(p.slug, doc.id)
}
payload.logger.info(`Seeded ${products.length} products`)

// ---- Projects ----
for (const p of projects) {
  const doc = await payload.create({
    collection: 'projects',
    locale: 'id',
    data: {
      ...p.id,
      slug: p.slug,
      featured: p.featured,
      productsUsed: p.products.map((s) => productIds.get(s)!),
      _status: 'published',
    },
  })
  await payload.update({
    collection: 'projects',
    id: doc.id,
    locale: 'en',
    data: { ...p.en, _status: 'published' },
  })
}
payload.logger.info(`Seeded ${projects.length} projects`)

// ---- Globals ----
await payload.updateGlobal({
  slug: 'site-settings',
  locale: 'id',
  data: { ...siteSettings.base, ...siteSettings.id },
})
await payload.updateGlobal({ slug: 'site-settings', locale: 'en', data: siteSettings.en })

const homeData = (l: typeof homePage.id) => ({
  hero: l.hero,
  stats: homePage.stats.map((value, i) => ({ value, label: l.statLabels[i] })),
  segments: {
    heading: l.segments.heading,
    subheading: l.segments.subheading,
    enterprise: { ...l.segments.enterprise, points: l.segments.enterprise.points.map((text) => ({ text })) },
    sme: { ...l.segments.sme, points: l.segments.sme.points.map((text) => ({ text })) },
  },
  process: l.process,
  industries: { heading: l.industries.heading, items: l.industries.items.map((name) => ({ name })) },
  cta: l.cta,
})
const home = await payload.updateGlobal({
  slug: 'home-page',
  locale: 'id',
  data: { ...homeData(homePage.id), featuredProducts: homePage.featuredProducts.map((s) => productIds.get(s)!) },
})
await payload.updateGlobal({ slug: 'home-page', locale: 'en', data: withIds(home, homeData(homePage.en)) })

const aboutData = (l: typeof aboutPage.id) => ({
  heading: l.heading,
  intro: l.intro,
  story: l.story,
  facts: aboutPage.facts.map((value, i) => ({ value, label: l.factLabels[i] })),
  values: l.values,
  capabilities: l.capabilities.map((name) => ({ name })),
})
const about = await payload.updateGlobal({ slug: 'about-page', locale: 'id', data: aboutData(aboutPage.id) })
await payload.updateGlobal({ slug: 'about-page', locale: 'en', data: withIds(about, aboutData(aboutPage.en)) })

payload.logger.info('Seed complete ✔')
process.exit(0)
