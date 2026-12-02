# The Bag Room

A showcase website for a personal collection of preloved handbags. It isn't a shop with a checkout. Visitors browse the bags, look at the photos, read the description and the honest condition notes, and see straight away whether each bag is **available**, **reserved** or **sold**. If they're interested they send a message through the "Ask about this bag" form.

## Features

- **Collection page** (`/`): editorial hero, a grid of every bag with availability filters (All / Available / Reserved / Sold), and a condition-grading guide.
- **Bag pages** (`/bags/<slug>`): photo gallery, price (optional), description, condition grade with written notes, details (style, material, colour, dimensions, extras) and suggestions for other bags.
- **Enquiries**: the "Ask about this bag" form is handled by Netlify Forms. Submissions show up in the Netlify dashboard under **Forms → bag-inquiry**, and email notifications can be switched on there.
- Images are resized and converted to WebP on the fly by the Netlify Image CDN.

## Adding or updating bags

Everything lives in **`src/data/bags.ts`**:

1. Put the photos in `public/img/` (e.g. `my-bag-1.jpg`, `my-bag-2.jpg`).
2. Add an entry to the `bags` list with a unique `slug`, a name, a description, a `condition`, `conditionNotes`, an `availability` (`'available' | 'reserved' | 'sold'`) and the `photos` filenames. The first photo is the cover.
3. To mark a bag as sold, change `availability` to `'sold'`. Leave out `price` to hide the price.

The shop name and intro text are in the `shop` object in the same file.

## Tech

TanStack Start (React 19), Tailwind CSS 4, shadcn/ui components, Netlify Forms and Netlify Image CDN, deployed on Netlify.

## Running locally

```bash
pnpm install
netlify dev        # or: pnpm dev
```

## Possible next steps

- A password-protected admin page for adding bags, uploading photos and changing availability without editing code (Netlify Identity + Netlify Database + Netlify Blobs).
- Replacing the sample photos and descriptions with the real collection.
