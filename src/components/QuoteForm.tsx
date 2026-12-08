'use client'

import { useActionState } from 'react'

import type { QuoteState } from '@/app/(frontend)/[locale]/contact/actions'
import type { Dictionary } from '@/i18n/dictionaries'

import { ArrowRight, Check } from './icons'

type Action = (state: QuoteState, fd: FormData) => Promise<QuoteState>

const input =
  'mt-1.5 block w-full rounded border border-steel-300 bg-white px-3.5 py-3 text-[0.9375rem] outline-none transition-colors placeholder:text-steel-400 focus:border-ink focus:ring-2 focus:ring-accent/25'
const label = 'block text-sm font-medium text-steel-700'

export function QuoteForm({
  action,
  t,
  products,
  defaultProduct,
}: {
  action: Action
  t: Dictionary['contact']
  products: string[]
  defaultProduct?: string
}) {
  const [state, formAction, pending] = useActionState<QuoteState, FormData>(action, { status: 'idle' })

  if (state.status === 'success') {
    return (
      <div className="flex flex-col items-start gap-4 rounded border border-steel-200 bg-white p-8" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-accent text-white">
          <Check className="size-6" />
        </span>
        <p className="text-lg font-medium">{t.success}</p>
      </div>
    )
  }

  return (
    <form action={formAction} className="grid gap-5 rounded border border-steel-200 bg-white p-6 sm:grid-cols-2 sm:p-8">
      <h2 className="text-xl font-bold sm:col-span-2">{t.formHeading}</h2>

      <label className={label}>
        {t.name} *
        <input name="name" required autoComplete="name" className={input} />
      </label>
      <label className={label}>
        {t.company}
        <input name="company" autoComplete="organization" className={input} />
      </label>
      <label className={label}>
        {t.email} *
        <input name="email" type="email" required autoComplete="email" className={input} />
      </label>
      <label className={label}>
        {t.phone}
        <input name="phone" type="tel" autoComplete="tel" className={input} />
      </label>
      <label className={label}>
        {t.companySize}
        <select name="companySize" defaultValue="" className={input}>
          <option value="">{t.select}</option>
          {Object.entries(t.companySizes).map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
      </label>
      <label className={label}>
        {t.product}
        <input name="product" list="product-options" defaultValue={defaultProduct} className={input} />
        <datalist id="product-options">
          {products.map((p) => (
            <option key={p} value={p} />
          ))}
        </datalist>
      </label>
      <label className={`${label} sm:col-span-2`}>
        {t.quantity}
        <input name="quantity" className={input} />
      </label>
      <label className={`${label} sm:col-span-2`}>
        {t.message}
        <textarea name="message" rows={5} className={input} />
      </label>

      {/* Honeypot for spam bots */}
      <div aria-hidden className="absolute -left-[9999px]">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {(state.status === 'invalid' || state.status === 'error') && (
        <p className="rounded bg-accent-100 px-4 py-3 text-sm text-accent-600 sm:col-span-2" role="alert">
          {state.status === 'invalid' ? t.required : t.error}
        </p>
      )}

      <div className="sm:col-span-2">
        <button type="submit" disabled={pending} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
          {pending ? t.sending : t.submit}
          {!pending && <ArrowRight className="size-4" />}
        </button>
      </div>
    </form>
  )
}
