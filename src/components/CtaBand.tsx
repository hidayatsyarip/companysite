import Link from 'next/link'

import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { href } from '@/lib/utils'

import { ArrowRight, WhatsApp } from './icons'

export function CtaBand({
  locale,
  dict,
  heading,
  text,
  whatsapp,
}: {
  locale: Locale
  dict: Dictionary
  heading?: string | null
  text?: string | null
  whatsapp: string | null
}) {
  return (
    <section className="container-site py-16 lg:py-24">
      <div className="relative overflow-hidden rounded bg-accent px-6 py-12 text-white sm:px-12 lg:px-16 lg:py-16">
        <div className="blueprint pointer-events-none absolute inset-0 text-white opacity-60" aria-hidden />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl leading-tight font-bold sm:text-4xl">{heading}</h2>
            {text && <p className="mt-4 text-lg text-white/85">{text}</p>}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={href(locale, '/contact')} className="btn bg-ink text-white hover:bg-steel-800">
              {dict.cta.quote}
              <ArrowRight className="size-4" />
            </Link>
            {whatsapp && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border border-white/50 text-white hover:bg-white/10"
              >
                <WhatsApp className="size-5" />
                {dict.cta.whatsapp}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
