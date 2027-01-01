import { cn } from '@/lib/utils'

export function TricolorRule({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('flex h-1 w-16', className)}>
      <span className="flex-1 bg-primary" />
      <span className="flex-1 bg-border" />
      <span className="flex-1 bg-brand-red" />
    </div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'default',
}: {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'default' | 'inverted'
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-4', align === 'center' && 'mx-auto items-center text-center')}>
      <p
        className={cn(
          'text-sm font-semibold uppercase tracking-widest',
          tone === 'inverted' ? 'text-primary-foreground/80' : 'text-brand-red',
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          'text-balance text-3xl font-bold leading-tight tracking-tight md:text-4xl',
          tone === 'inverted' ? 'text-primary-foreground' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'text-pretty text-lg leading-relaxed',
            tone === 'inverted' ? 'text-primary-foreground/80' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
