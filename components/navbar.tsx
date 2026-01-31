import Link from "next/link"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b-4 border-primary/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-20 md:h-24 items-center justify-center">
          <Link href="/" className="font-[var(--font-display)] text-secondary text-5xl md:text-6xl tracking-wide">
            Federica Franchi
          </Link>
        </div>
      </div>
    </nav>
  )
}
