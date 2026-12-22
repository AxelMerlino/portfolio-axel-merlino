import { profile } from '../data/portfolio'

export function ProfilePhoto({ className }: { className?: string }) {
  return (
    <div className={className}>
      <img
        src={profile.photo}
        alt={`Retrato de ${profile.shortName}`}
        width={432}
        height={432}
        fetchPriority="high"
        className="size-full object-cover"
      />
    </div>
  )
}
