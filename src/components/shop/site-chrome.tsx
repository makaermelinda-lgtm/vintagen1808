import { Link } from '@tanstack/react-router'
import { shop } from '@/data/bags'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-4 sm:px-6">
        <Link to="/" className="font-display text-xl italic tracking-tight">
          {shop.name}
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link
            to="/"
            hash="collection"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Collection
          </Link>
          <Link
            to="/"
            hash="condition"
            className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline"
          >
            Condition guide
          </Link>
        </nav>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-content flex-col gap-2 px-4 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="font-display text-lg italic text-foreground">{shop.name}</p>
        <p>Preloved bags, honestly described. Viewing by appointment.</p>
      </div>
    </footer>
  )
}
