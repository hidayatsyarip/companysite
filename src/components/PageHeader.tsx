import Link from 'next/link'
import type { ReactNode } from 'react'

export function PageHeader({
  crumbs,
  title,
  intro,
  children,
}: {
  crumbs?: { href: string; label: string }[]
  title: string
  intro?: string | null
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden border-b border-steel-200 bg-white">
      <div className="blueprint pointer-events-none absolute inset-0 text-steel-400 [mask-image:linear-gradient(to_left,black,transparent_70%)]" aria-hidden />
      <div className="container-site relative py-14 lg:py-20">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-steel-500">
            <ol className="flex flex-wrap items-center gap-2">
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-2">
                  <Link href={c.href} className="hover:text-ink">
                    {c.label}
                  </Link>
                  <span aria-hidden>/</span>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="max-w-4xl text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-steel-600">{intro}</p>}
        {children}
      </div>
    </section>
  )
}
