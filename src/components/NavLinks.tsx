'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { cn } from '@/lib/utils'

export function NavLinks({ links }: { links: { href: string; label: string }[] }) {
  const pathname = usePathname()
  return (
    <ul className="flex items-center gap-1">
      {links.map((link) => {
        const active = pathname === link.href || pathname.startsWith(`${link.href}/`)
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'relative px-3 py-2 text-[0.9375rem] font-medium transition-colors',
                active ? 'text-ink' : 'text-steel-600 hover:text-ink',
              )}
            >
              {link.label}
              {active && <span className="absolute inset-x-3 -bottom-[1px] h-0.5 bg-accent" />}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
