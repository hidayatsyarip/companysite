'use client'

import { useState } from 'react'

import type { ProductIcon } from '@/lib/productIcons'
import { cn } from '@/lib/utils'
import type { Media } from '@/payload-types'

import { MediaImage } from './MediaImage'

export function Gallery({ images, fallbackIcon }: { images: Media[]; fallbackIcon?: ProductIcon | null }) {
  const [active, setActive] = useState(0)
  const current = images[active] ?? null

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded border border-steel-200 bg-white">
        <MediaImage media={current} fallbackIcon={fallbackIcon} priority sizes="(min-width: 1024px) 55vw, 100vw" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-3">
          {images.map((img, i) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={img.alt ?? `Image ${i + 1}`}
              aria-current={i === active}
              className={cn(
                'relative aspect-square overflow-hidden rounded border-2 transition-colors',
                i === active ? 'border-accent' : 'border-transparent hover:border-steel-300',
              )}
            >
              <MediaImage media={img} sizes="120px" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
