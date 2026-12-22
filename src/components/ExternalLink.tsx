import type { ReactNode } from 'react'

interface ExternalLinkProps {
  href: string
  children: ReactNode
  className?: string
  /** Contexto para lectores de pantalla cuando el texto visible se repite. */
  context?: string
}

export function ExternalLink({ href, children, className, context }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only">{context ? ` ${context}` : ''} (se abre en otra pestaña)</span>
    </a>
  )
}
