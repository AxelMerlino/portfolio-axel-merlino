import type { ReactNode } from 'react'
import { cn } from '../utils/cn'

interface SectionProps {
  id: string
  title: string
  intro?: string
  children: ReactNode
  className?: string
}

export function Section({ id, title, intro, children, className }: SectionProps) {
  const headingId = `${id}-titulo`

  return (
    <section id={id} aria-labelledby={headingId} className={cn('shell py-16 md:py-24', className)}>
      <div className="mb-8 md:mb-12">
        <h2 id={headingId} className="display text-4xl md:text-5xl">
          {title}
        </h2>
        {intro ? <p className="mt-4 max-w-[58ch] text-lg text-muted">{intro}</p> : null}
      </div>
      {children}
    </section>
  )
}
