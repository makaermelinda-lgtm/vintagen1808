import { useState } from 'react'
import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { bags, conditionScale, getBag, photoUrl, type Bag } from '@/data/bags'
import { AvailabilityBadge } from '@/components/shop/availability-badge'
import { BagCard } from '@/components/shop/bag-card'
import { InquiryForm } from '@/components/shop/inquiry-form'
import { SiteFooter, SiteHeader } from '@/components/shop/site-chrome'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/bags/$slug')({
  loader: ({ params }) => {
    const bag = getBag(params.slug)
    if (!bag) throw notFound()
    return bag
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — The Bag Room` },
          { name: 'description', content: loaderData.tagline },
          { property: 'og:image', content: `/img/${loaderData.photos[0]}` },
        ]
      : [],
  }),
  component: BagPage,
})

function BagPage() {
  const bag = Route.useLoaderData()
  // Keyed so photo selection and the form reset when moving between bags.
  return <BagView key={bag.slug} bag={bag} />
}

function BagView({ bag }: { bag: Bag }) {
  const [active, setActive] = useState(0)
  const sold = bag.availability === 'sold'
  const more = bags.filter((b) => b.slug !== bag.slug && b.availability !== 'sold').slice(0, 3)

  const details: [string, string | undefined][] = [
    ['Style', bag.style],
    ['Material', bag.material],
    ['Colour', bag.colour],
    ['Dimensions', bag.dimensions],
    ['Comes with', bag.includes],
  ]

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-content px-4 pb-24 pt-8 sm:px-6">
        <Link
          to="/"
          hash="collection"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          ← Back to the collection
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-muted">
              {bag.photos.map((p, i) => (
                <img
                  key={p}
                  src={photoUrl(p, 1200)}
                  srcSet={`${photoUrl(p, 700)} 700w, ${photoUrl(p, 1200)} 1200w, ${photoUrl(p, 1600)} 1600w`}
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  alt={`${bag.name} — photo ${i + 1} of ${bag.photos.length}`}
                  aria-hidden={i !== active}
                  className={cn(
                    'absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:transition-none',
                    i === active ? 'opacity-100' : 'opacity-0',
                    sold && 'grayscale-[30%]',
                  )}
                />
              ))}
              <AvailabilityBadge availability={bag.availability} className="absolute left-4 top-4" />
            </div>
            {bag.photos.length > 1 && (
              <div className="mt-4 flex gap-3" role="group" aria-label="Choose photo">
                {bag.photos.map((p, i) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show photo ${i + 1}`}
                    aria-pressed={i === active}
                    className={cn(
                      'w-20 overflow-hidden rounded-sm border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-24',
                      i === active ? 'border-foreground' : 'border-transparent opacity-70 hover:opacity-100',
                    )}
                  >
                    <img src={photoUrl(p, 200)} alt="" className="aspect-[4/5] w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">{bag.style}</p>
            <h1 className="mt-3 font-display text-4xl font-light leading-tight tracking-tight sm:text-5xl">
              {bag.name}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">{bag.tagline}</p>

            {bag.price && (
              <p className={cn('mt-6 text-2xl font-semibold', sold && 'text-muted-foreground line-through')}>
                {bag.price}
              </p>
            )}
            <p className="mt-2 text-sm text-muted-foreground">
              {bag.availability === 'available' && 'Available — get in touch to arrange a viewing or purchase.'}
              {bag.availability === 'reserved' && 'Currently reserved for someone. Ask to be told if it becomes free again.'}
              {bag.availability === 'sold' && 'This bag has found a new home.'}
            </p>

            <div className="mt-8 space-y-4 text-base leading-relaxed">
              {bag.description.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <section className="mt-10 rounded-sm bg-secondary p-6">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Condition
                </h2>
                <p className="font-display text-2xl italic">{bag.condition}</p>
              </div>
              <p className="mt-1 text-right text-xs text-muted-foreground">{conditionScale[bag.condition]}</p>
              <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed">{bag.conditionNotes}</p>
            </section>

            <dl className="mt-8 divide-y divide-border border-y border-border text-sm">
              {details
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6 py-3">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
            </dl>

            {!sold && (
              <div className="mt-10">
                <InquiryForm bagName={bag.name} />
              </div>
            )}
          </div>
        </div>

        {more.length > 0 && (
          <section className="mt-24 border-t border-border pt-14">
            <h2 className="font-display text-3xl tracking-tight">You might also like</h2>
            <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((b, i) => (
                <BagCard key={b.slug} bag={b} index={i} />
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  )
}
