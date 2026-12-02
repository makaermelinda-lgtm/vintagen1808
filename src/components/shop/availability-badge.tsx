import type { Availability } from '@/data/bags'
import { cn } from '@/lib/utils'

const styles: Record<Availability, { label: string; dot: string; chip: string }> = {
  available: {
    label: 'Available',
    dot: 'bg-success',
    chip: 'bg-card/90 text-foreground',
  },
  reserved: {
    label: 'Reserved',
    dot: 'bg-warning',
    chip: 'bg-card/90 text-foreground',
  },
  sold: {
    label: 'Sold',
    dot: 'bg-primary-foreground',
    chip: 'bg-primary text-primary-foreground',
  },
}

export function AvailabilityBadge({
  availability,
  className,
}: {
  availability: Availability
  className?: string
}) {
  const s = styles[availability]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur',
        s.chip,
        className,
      )}
    >
      <span className={cn('size-1.5 rounded-full', s.dot)} aria-hidden />
      {s.label}
    </span>
  )
}

export const availabilityLabel = (a: Availability) => styles[a].label
