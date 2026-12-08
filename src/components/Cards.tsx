import Link from 'next/link'

import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { asCategory, asMedia, firstImage, productIcon, projectIcon } from '@/lib/cms'
import { href, pad } from '@/lib/utils'
import type { Category, Product, Project } from '@/payload-types'

import { ArrowRight, ArrowUpRight, ProductIllustration } from './icons'
import { MediaImage } from './MediaImage'

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const category = asCategory(product.category)
  return (
    <Link
      href={href(locale, `/products/${product.slug}`)}
      className="group flex flex-col overflow-hidden rounded border border-steel-200 bg-white transition-shadow hover:shadow-xl hover:shadow-steel-900/5"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <MediaImage
          media={firstImage(product)}
          fallbackIcon={productIcon(product)}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-steel-200 p-5">
        {category && <p className="font-mono text-[0.6875rem] tracking-wider text-steel-500 uppercase">{category.name}</p>}
        <h3 className="mt-1.5 text-lg leading-snug font-bold">{product.name}</h3>
        {product.summary && <p className="mt-2 line-clamp-2 text-sm text-steel-600">{product.summary}</p>}
        <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold text-accent-600">
          <span className="border-b border-transparent group-hover:border-current">Detail</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}

export function CategoryCard({
  category,
  index,
  count,
  locale,
  dict,
}: {
  category: Category
  index: number
  count: number
  locale: Locale
  dict: Dictionary
}) {
  return (
    <Link
      href={`${href(locale, '/products')}?category=${category.slug}`}
      className="group relative flex flex-col bg-white p-6 transition-colors hover:bg-ink hover:text-white"
    >
      <div className="flex items-start justify-between font-mono text-xs text-steel-500 group-hover:text-steel-400">
        <span>{pad(index + 1)}</span>
        <span>
          {count} {dict.home.products}
        </span>
      </div>
      <div className="relative mx-auto my-6 aspect-[4/3] w-full max-w-60 overflow-hidden">
        {asMedia(category.image)?.url ? (
          <MediaImage media={asMedia(category.image)} sizes="240px" />
        ) : (
          <ProductIllustration
            icon={category.icon}
            className="h-full w-full text-steel-700 transition-colors group-hover:text-steel-200 group-hover:[--illo-accent:var(--color-accent-400)]"
          />
        )}
      </div>
      <div className="mt-auto flex items-end justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold">{category.name}</h3>
          {category.description && (
            <p className="mt-1.5 line-clamp-2 text-sm text-steel-600 group-hover:text-steel-300">
              {category.description}
            </p>
          )}
        </div>
        <ArrowUpRight className="size-6 shrink-0 text-accent transition group-hover:text-accent-400-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </Link>
  )
}

export function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <Link href={href(locale, `/projects/${project.slug}`)} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded">
        <MediaImage
          media={asMedia(project.cover)}
          fallbackIcon={projectIcon(project)}
          tone="dark"
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {project.industry && (
          <span className="absolute top-4 left-4 rounded-sm bg-white/95 px-2.5 py-1 font-mono text-[0.6875rem] tracking-wider text-ink uppercase">
            {project.industry}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg leading-snug font-bold group-hover:text-accent-600">{project.title}</h3>
          {(project.client || project.location || project.year) && (
            <p className="mt-1 text-sm text-steel-500">
              {[project.client, project.location, project.year].filter(Boolean).join(' · ')}
            </p>
          )}
          {project.summary && <p className="mt-1.5 line-clamp-2 text-sm text-steel-600">{project.summary}</p>}
        </div>
        <ArrowUpRight className="mt-1 size-5 shrink-0 text-steel-400 group-hover:text-accent" />
      </div>
    </Link>
  )
}
