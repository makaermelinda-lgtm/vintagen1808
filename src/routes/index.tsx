import { useMemo, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { bags, conditionScale, photoUrl, shop, type Availability, type Condition } from '@/data/bags'
import { BagCard } from '@/components/shop/bag-card'
import { SiteFooter, SiteHeader } from '@/components/shop/site-chrome'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/')({
  component: Home,
})

type Filter = 'all' | Availability

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All bags' },
  { id: 'available', label: 'Available' },
  { id: 'reserved', label: 'Reserved' },
  { id: 'sold', label: 'Sold' },
]

function Home() {
  const [filter, setFilter] = useState<Filter>('all')
  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: bags.length, available: 0, reserved: 0, sold: 0 }
    for (const b of bags) c[b.availability]++
    return c
  }, [])
  const visible = filter === 'all' ? bags : bags.filter((b) => b.availability === filter)
  const hero = bags.find((b) => b.availability === 'available') ?? bags[0]

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-content gap-10 px-4 pb-16 pt-12 sm:px-6 md:grid-cols-12 md:pt-20">
          <div className="md:col-span-7 md:pt-10">
            <p className="rise text-xs font-semibold uppercase tracking-[0.24em] text-accent">
              Preloved · Curated · {counts.available} available now
            </p>
            <h1 className="rise mt-5 font-display text-5xl font-light leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl" style={{ animationDelay: '80ms' }}>
              Bags with a <em className="font-normal text-accent">past</em>,<br />
              ready for their next story.
            </h1>
            <p className="rise mt-8 max-w-reading text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: '160ms' }}>
              {shop.intro}
            </p>
            <a
              href="#collection"
              className="rise mt-10 inline-flex items-center gap-3 border-b border-foreground pb-1 text-sm font-semibold uppercase tracking-[0.18em] transition-colors hover:border-accent hover:text-accent"
              style={{ animationDelay: '240ms' }}
            >
              Browse the collection <span aria-hidden>↓</span>
            </a>
          </div>
          <div className="relative md:col-span-5">
            <div className="rise relative aspect-[4/5] overflow-hidden rounded-sm md:-rotate-2" style={{ animationDelay: '200ms' }}>
              <img
                src={photoUrl(hero.photos[0], 900)}
                alt={hero.name}
                className="size-full object-cover"
              />
            </div>
            <div className="rise absolute -bottom-6 -left-4 hidden w-40 overflow-hidden rounded-sm border-4 border-background shadow-xl sm:block md:-left-12" style={{ animationDelay: '320ms' }}>
              <img src={photoUrl(hero.photos[1] ?? hero.photos[0], 320)} alt="" aria-hidden className="aspect-square w-full object-cover" />
            </div>
          </div>
        </section>

        {/* Collection */}
        <section id="collection" className="scroll-mt-20 border-t border-border">
          <div className="mx-auto max-w-content px-4 py-16 sm:px-6">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="font-display text-4xl tracking-tight sm:text-5xl">The collection</h2>
                <p className="mt-2 text-muted-foreground">
                  Tap any bag for more photos, the full description and condition notes.
                </p>
              </div>
              <div role="group" aria-label="Filter by availability" className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    aria-pressed={filter === f.id}
                    className={cn(
                      'rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                      filter === f.id
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-card text-foreground hover:border-foreground',
                    )}
                  >
                    {f.label}
                    <span className="ml-2 tabular-nums opacity-60">{counts[f.id]}</span>
                  </button>
                ))}
              </div>
            </div>

            {visible.length === 0 ? (
              <div className="mt-12 rounded-sm border border-dashed border-border px-6 py-16 text-center">
                <p className="font-display text-2xl">Nothing here right now</p>
                <p className="mt-2 text-muted-foreground">
                  No bags match this filter at the moment — have a look at the full collection.
                </p>
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="mt-6 text-sm font-semibold underline underline-offset-4"
                >
                  Show all bags
                </button>
              </div>
            ) : (
              <div key={filter} className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((bag, i) => (
                  <BagCard key={bag.slug} bag={bag} index={i} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Condition guide */}
        <section id="condition" className="scroll-mt-20 bg-primary text-primary-foreground">
          <div className="mx-auto grid max-w-content gap-10 px-4 py-20 sm:px-6 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="font-display text-4xl tracking-tight">How I grade condition</h2>
              <p className="mt-4 text-primary-foreground/70">
                Every bag is inspected by hand. Any wear is written down and photographed, so there
                are no surprises.
              </p>
            </div>
            <dl className="divide-y divide-primary-foreground/15 md:col-span-8">
              {(Object.keys(conditionScale) as Condition[]).map((c) => (
                <div key={c} className="grid gap-1 py-4 sm:grid-cols-3 sm:gap-6">
                  <dt className="font-display text-xl italic">{c}</dt>
                  <dd className="text-primary-foreground/75 sm:col-span-2">{conditionScale[c]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
