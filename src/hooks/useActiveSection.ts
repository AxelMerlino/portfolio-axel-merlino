import { useEffect, useState } from 'react'

/** Id de la sección que cruza la franja de lectura de la pantalla, o '' si no hay ninguna. */
export function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id)
          } else {
            visible.delete(entry.target.id)
          }
        }
        setActiveId(ids.findLast((id) => visible.has(id)) ?? '')
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )

    for (const id of ids) {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    }

    return () => observer.disconnect()
  }, [ids])

  return activeId
}
