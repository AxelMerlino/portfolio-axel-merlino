import { cn } from '../utils/cn'

interface TechListProps {
  items: string[]
  label: string
  className?: string
}

export function TechList({ items, label, className }: TechListProps) {
  return (
    <ul aria-label={label} className={cn('flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-mint', className)}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
