import { Link } from '@tanstack/react-router'
import { photoUrl, type Bag } from '@/data/bags'
import { cn } from '@/lib/utils'
import { AvailabilityBadge } from './availability-badge'

export function BagCard({ bag, index }: { bag: Bag; index: number }) {
  const sold = bag.availability === 'sold'
  return (
    <Link
      to="/bags/$slug"
      params={{ slug: bag.slug }}
      className="group rise block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      style={{ animationDelay: `${120 + index * 80}ms` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-muted">
        <img
          src={photoUrl(bag.photos[0], 720)}
          srcSet={`${photoUrl(bag.photos[0], 480)} 480w, ${photoUrl(bag.photos[0], 720)} 720w, ${photoUrl(bag.photos[0], 1000)} 1000w`}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          alt={bag.name}
          loading={index < 3 ? 'eager' : 'lazy'}
          className={cn(
            'absolute inset-0 size-full object-cover transition-[transform,opacity] duration-700 group-hover:scale-[1.04] motion-reduce:transition-none',
            sold && 'opacity-70 grayscale-[35%]',
          )}
        />
        {bag.photos[1] && (
          <img
            src={photoUrl(bag.photos[1], 720)}
            alt=""
            loading="lazy"
            aria-hidden
            className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
          />
        )}
        <AvailabilityBadge availability={bag.availability} className="absolute left-3 top-3" />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl leading-tight transition-colors group-hover:text-accent">
            {bag.name}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{bag.tagline}</p>
        </div>
        {bag.price && (
          <p className={cn('shrink-0 text-sm font-semibold', sold && 'text-muted-foreground line-through')}>
            {bag.price}
          </p>
        )}
      </div>
      <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
        Condition · <span className="text-foreground">{bag.condition}</span>
      </p>
    </Link>
  )
}
