"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#ffc09f]/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="font-display text-2xl text-foreground tracking-[0.08em]"
          >
            Federica Franchi
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {[
              { label: "Chi Sono", href: "#chi-sono" },
              { label: "Servizi", href: "#servizi" },
              { label: "Testimonianze", href: "#testimonianze" },
              { label: "Contatti", href: "#contatti" },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 tracking-wide"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex">
            <Link
              href="#prenota"
              className="text-sm font-medium bg-[#a0ced9] text-foreground px-5 py-2.5 rounded-full hover:bg-[#88bfcb] transition-colors duration-200 tracking-wide"
            >
              Prenota
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 space-y-3 border-t border-[#ffc09f]/30 pt-4">
            {[
              { label: "Chi Sono", href: "#chi-sono" },
              { label: "Servizi", href: "#servizi" },
              { label: "Testimonianze", href: "#testimonianze" },
              { label: "Contatti", href: "#contatti" },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="block text-sm font-medium text-muted-foreground py-1 tracking-wide"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link
              href="#prenota"
              className="inline-block text-sm font-medium bg-[#a0ced9] text-foreground px-5 py-2.5 rounded-full mt-2"
              onClick={() => setOpen(false)}
            >
              Prenota
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
