import { cn } from '@/lib/utils'

export function SectionHeading({
  index,
  eyebrow,
  heading,
  text,
  dark,
  className,
}: {
  index?: string
  eyebrow: string
  heading?: string | null
  text?: string | null
  dark?: boolean
  className?: string
}) {
  return (
    <div className={cn('max-w-3xl', className)}>
      <p className={cn('eyebrow', dark ? 'text-steel-400' : 'text-steel-500')}>
        {index && <span className={dark ? 'text-accent-400' : 'text-accent'}>{index} /</span>}
        {eyebrow}
      </p>
      {heading && (
        <h2
          className={cn(
            'mt-4 text-3xl leading-[1.1] font-bold sm:text-4xl lg:text-5xl',
            dark ? 'text-white' : 'text-ink',
          )}
        >
          {heading}
        </h2>
      )}
      {text && (
        <p className={cn('mt-5 text-lg leading-relaxed', dark ? 'text-steel-300' : 'text-steel-600')}>{text}</p>
      )}
    </div>
  )
}
