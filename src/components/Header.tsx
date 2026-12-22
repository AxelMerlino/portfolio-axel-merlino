import { useEffect, useRef, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { cv, navigation, profile } from '../data/portfolio'
import { useActiveSection } from '../hooks/useActiveSection'

const sectionIds = navigation.map((item) => item.id)

export function Header() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const activeId = useActiveSection(sectionIds)

  useEffect(() => {
    if (!open) {
      return
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onDesktop = () => setOpen(false)

    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onDesktop)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-graphite">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <a href="#inicio" className="display text-lg" onClick={() => setOpen(false)}>
          {profile.shortName}
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-7">
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="nav-link" aria-current={activeId === item.id ? 'location' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={cv.path} download={cv.fileName} className="button button-quiet button-small">
            <Download className="size-4" aria-hidden="true" />
            <span>
              <span className="sr-only">Descargar </span>CV
            </span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-11 place-items-center rounded-md hover:bg-raised lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="menu-movil"
        aria-label="Menú"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-line bg-surface lg:hidden"
      >
        <ul className="shell py-3">
          {navigation.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className="display block py-3 text-2xl" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
