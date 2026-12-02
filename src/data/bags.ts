/**
 * The bag catalogue. This is the ONLY file you need to edit to add, change,
 * or mark bags as sold. Photos live in `public/img/` and are referenced by
 * filename (e.g. 'cognac-1.png').
 */

export type Availability = 'available' | 'reserved' | 'sold'

export type Condition =
  | 'New with tags'
  | 'Excellent'
  | 'Very good'
  | 'Good'
  | 'Fair'

export interface Bag {
  slug: string
  name: string
  /** Short line shown on the card. */
  tagline: string
  /** Longer description shown on the bag's page. Separate paragraphs with a blank line. */
  description: string
  condition: Condition
  /** Honest notes about wear, marks, repairs. */
  conditionNotes: string
  availability: Availability
  /** Optional asking price, shown as-is. Leave out to hide prices. */
  price?: string
  style: string
  material: string
  colour: string
  dimensions: string
  includes?: string
  /** Image filenames inside public/img. First one is the cover. */
  photos: string[]
}

export const shop = {
  name: 'The Bag Room',
  intro:
    'A small, personal collection of preloved handbags — each one photographed, described honestly and graded for condition. Nothing is sold online: if a bag catches your eye, send a message and I’ll get back to you.',
}

export const conditionScale: Record<Condition, string> = {
  'New with tags': 'Never used, original tags attached.',
  Excellent: 'Barely used. No visible signs of wear.',
  'Very good': 'Lightly used. Minor marks only visible up close.',
  Good: 'Used and loved. Some visible wear, described in the notes.',
  Fair: 'Clear signs of wear or repairs, priced accordingly.',
}

export const bags: Bag[] = [
  {
    slug: 'cognac-top-handle',
    name: 'Cognac Top-Handle',
    tagline: 'Structured calf leather, gold push-lock',
    description:
      'A structured top-handle bag in rich cognac calf leather with a polished gold push-lock. The frame holds its shape beautifully, and the leather has softened into a lovely warm patina.\n\nTwo inner compartments and a slip pocket keep everyday essentials organised. It comes with a detachable shoulder strap for hands-free wear.',
    condition: 'Very good',
    conditionNotes:
      'Light surface scuffs on the front flap and a little darkening at the handle base, consistent with gentle use. Hardware is bright with no tarnish. Interior is clean.',
    availability: 'available',
    price: '€240',
    style: 'Top-handle',
    material: 'Calf leather',
    colour: 'Cognac',
    dimensions: '28 × 22 × 11 cm',
    includes: 'Shoulder strap, dust bag',
    photos: ['cognac-1.png', 'cognac-2.png'],
  },
  {
    slug: 'black-quilted-shoulder',
    name: 'Black Quilted Shoulder Bag',
    tagline: 'Diamond-quilted lambskin, chain strap',
    description:
      'A timeless quilted flap bag in soft black lambskin with a woven leather-and-chain strap that can be worn long or doubled up on the shoulder.\n\nThe turn-lock closure is smooth and secure. Inside there is a zip pocket and a slip pocket.',
    condition: 'Excellent',
    conditionNotes:
      'Corners are crisp with no rubbing. Very faint softening of the quilting from use. Chain shows only micro-scratches.',
    availability: 'available',
    price: '€380',
    style: 'Shoulder / crossbody',
    material: 'Lambskin leather',
    colour: 'Black, silver hardware',
    dimensions: '25 × 16 × 7 cm',
    includes: 'Dust bag',
    photos: ['quilted-1.png', 'quilted-2.png'],
  },
  {
    slug: 'cream-raffia-tote',
    name: 'Cream Raffia Tote',
    tagline: 'Hand-woven raffia, leather handles',
    description:
      'A roomy summer tote hand-woven from natural raffia with tan leather handles. Light enough for the beach and smart enough for the city.\n\nFully lined in linen, with a small interior pocket for keys and phone.',
    condition: 'New with tags',
    conditionNotes: 'Never used. Original tags still attached. Stored flat with tissue.',
    availability: 'available',
    price: '€95',
    style: 'Tote',
    material: 'Raffia, leather trims',
    colour: 'Natural cream',
    dimensions: '40 × 30 × 15 cm',
    photos: ['raffia-1.png', 'raffia-2.png'],
  },
  {
    slug: 'olive-suede-hobo',
    name: 'Olive Suede Hobo',
    tagline: 'Slouchy suede, brass zip',
    description:
      'A soft, slouchy hobo in olive suede that sits comfortably under the arm. The brass top zip keeps everything secure.\n\nGenerous inside — it fits a tablet, a book and a scarf with room to spare.',
    condition: 'Good',
    conditionNotes:
      'Some flattening of the suede nap along the strap where it rests on the shoulder. One small faint mark near the base (see photos). Zip runs smoothly.',
    availability: 'reserved',
    price: '€120',
    style: 'Hobo',
    material: 'Suede',
    colour: 'Olive green',
    dimensions: '36 × 30 × 10 cm',
    photos: ['hobo-1.png', 'hobo-2.png'],
  },
  {
    slug: 'canvas-weekender',
    name: 'Canvas & Leather Weekender',
    tagline: 'Waxed canvas duffle, brass fittings',
    description:
      'A sturdy weekender in tan canvas with dark brown leather trims and solid brass fittings. Carry it by the handles or with the detachable padded shoulder strap.\n\nPerfect cabin-size travel bag for a few days away.',
    condition: 'Good',
    conditionNotes:
      'Gentle patina on the leather trims and light softening of the canvas. No tears or stains. Lining has a tiny pen mark inside.',
    availability: 'available',
    price: '€160',
    style: 'Weekender / duffle',
    material: 'Canvas, leather',
    colour: 'Tan & dark brown',
    dimensions: '50 × 28 × 25 cm',
    includes: 'Shoulder strap',
    photos: ['weekender-1.png', 'weekender-2.png'],
  },
  {
    slug: 'burgundy-croc-clutch',
    name: 'Burgundy Croc Clutch',
    tagline: 'Croc-embossed leather, gold frame',
    description:
      'An evening clutch in deep burgundy croc-embossed leather with a slim gold frame clasp. Fits a phone, cards and a lipstick.\n\nA hidden chain can be tucked inside or worn on the shoulder.',
    condition: 'Very good',
    conditionNotes:
      'Slight wear on one lower corner. Clasp closes firmly. Interior clean.',
    availability: 'sold',
    price: '€110',
    style: 'Clutch',
    material: 'Croc-embossed leather',
    colour: 'Burgundy, gold hardware',
    dimensions: '24 × 14 × 5 cm',
    photos: ['clutch-1.png', 'clutch-2.png'],
  },
]

export function getBag(slug: string) {
  return bags.find((bag) => bag.slug === slug)
}

/** Serve a catalogue photo through the Netlify Image CDN at a given width. */
export function photoUrl(file: string, width: number) {
  return `/.netlify/images?url=/img/${encodeURIComponent(file)}&w=${width}&fm=webp&q=78`
}
