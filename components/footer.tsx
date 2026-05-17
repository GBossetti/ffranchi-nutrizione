import Link from "next/link"

export function Footer() {
  return (
    <footer id="contatti" style={{ backgroundColor: "#3d2b1f" }} className="border-t border-[#ffee93]/20">
      <div className="max-w-6xl mx-auto px-6 py-12">

        <div className="text-center mb-8">
          <Link
            href="/"
            className="font-display text-4xl text-white/90 tracking-[0.06em]"
          >
            Federica Franchi
          </Link>
          <p className="text-xs text-white/40 mt-1.5 tracking-[0.2em] uppercase font-medium">
            Biologa Nutrizionista
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-white/50 mb-8">
          {[
            { label: "Chi Sono", href: "#chi-sono" },
            { label: "Servizi", href: "#servizi" },
            { label: "Testimonianze", href: "#testimonianze" },
            { label: "Privacy", href: "#" },
            { label: "Contatti", href: "#contatti" },
          ].map(({ label, href }) => (
            <Link key={label} href={href} className="hover:text-white transition-colors duration-200 tracking-wide">
              {label}
            </Link>
          ))}
        </div>

        <div className="h-px w-48 mx-auto mb-6" style={{ background: "linear-gradient(to right, transparent, #ffee93, transparent)" }} />

        <address className="not-italic flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-white/50 mb-6 tracking-wide">
          <a href="mailto:federica.franchi@nutrizione.it" className="hover:text-white transition-colors duration-200">federica.franchi@nutrizione.it</a>
          <span className="text-white/20">·</span>
          <a href="tel:+391234567890" className="hover:text-white transition-colors duration-200">+39 123 456 7890</a>
          <span className="text-white/20">·</span>
          <span>Via Roma 123, 20100 Milano</span>
          <span className="text-white/20">·</span>
          <span>Lun–Ven 9:00–18:00</span>
        </address>

        <p className="text-center text-xs text-white/20">
          © {new Date().getFullYear()} Dott.ssa Federica Franchi. Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  )
}
