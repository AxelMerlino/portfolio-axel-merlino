import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio'

export function ProfilePhoto({ className }: { className?: string }) {
  const ref = useRef<HTMLImageElement>(null)
  const [failed, setFailed] = useState(false)

  // La imagen puede fallar antes de que React tome control del HTML generado.
  useEffect(() => {
    const image = ref.current
    if (image?.complete && image.naturalWidth === 0) {
      setFailed(true)
    }
  }, [])

  return (
    <div className={className}>
      {failed ? (
        <div className="display grid size-full place-items-center bg-raised text-6xl text-mint" aria-hidden="true">
          AM
        </div>
      ) : (
        <img
          ref={ref}
          src={profile.photo}
          alt={`Retrato de ${profile.shortName}`}
          width={432}
          height={432}
          fetchPriority="high"
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      )}
    </div>
  )
}
