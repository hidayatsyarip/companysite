import Image from 'next/image'

import type { ProductIcon } from '@/lib/productIcons'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import { ProductIllustration } from './icons'

type Props = {
  media: Media | null | undefined
  /** Illustration shown when there is no photo yet. */
  fallbackIcon?: ProductIcon | null
  sizes?: string
  priority?: boolean
  className?: string
  tone?: 'light' | 'dark'
}

/** Fills its (relatively positioned) parent. */
export function MediaImage({ media, fallbackIcon, sizes, priority, className, tone = 'light' }: Props) {
  if (media?.url) {
    const x = media.focalX ?? 50
    const y = media.focalY ?? 50
    return (
      <Image
        src={media.url}
        alt={media.alt ?? ''}
        fill
        sizes={sizes ?? '(min-width: 1024px) 33vw, 100vw'}
        priority={priority}
        className={cn('object-cover', className)}
        style={{ objectPosition: `${x}% ${y}%` }}
      />
    )
  }

  return (
    <div
      className={cn(
        'blueprint absolute inset-0 flex items-center justify-center',
        tone === 'dark' ? 'bg-steel-800 text-steel-300 [--illo-accent:var(--color-accent-400)]' : 'bg-steel-100 text-steel-600',
        className,
      )}
    >
      <ProductIllustration icon={fallbackIcon} className="h-3/5 w-3/5 max-w-72" />
    </div>
  )
}
