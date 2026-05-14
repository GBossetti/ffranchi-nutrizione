import Link from "next/link"

export function Prenota() {
  return (
    <section id="prenota" className="py-20 md:py-32" style={{ backgroundColor: "#ffc09f" }}>
      {/* Gold shimmer stripe */}
      <div className="h-px w-full mb-12 mx-auto max-w-xs" style={{ background: "linear-gradient(to right, transparent, #ffee93, transparent)" }} />

      <div className="max-w-3xl mx-auto px-6 text-center">
        <p className="text-foreground/50 text-xs font-medium tracking-[0.2em] uppercase mb-4">
          Inizia il tuo percorso
        </p>
        <h2 className="font-display text-3xl md:text-4xl text-foreground leading-tight mb-4 tracking-[0.04em]">
          Ogni percorso è diverso.
          <br />
          Il tuo piano inizia con una conversazione.
        </h2>
        <p className="text-foreground/60 mb-10 leading-relaxed text-sm font-light">
          Non esiste una soluzione unica. Contattami per una prima consulenza conoscitiva
          e scopriamo insieme quale approccio è giusto per te.
        </p>

        <Link
          href="#contatti"
          className="inline-flex items-center bg-[#3d2b1f] text-white font-medium px-8 py-4 rounded-full hover:bg-[#5a3e2e] transition-colors duration-200 text-sm tracking-wide mb-10"
        >
          Prenota la prima consulenza
        </Link>

        <div className="flex flex-col sm:flex-row gap-5 justify-center text-sm text-foreground/60">
          {[
            "Prima consulenza conoscitiva",
            "Piano personalizzato entro 48 ore",
            "Supporto continuo via email",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 justify-center sm:justify-start">
              <span
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "#adf7b640" }}
              >
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path d="M1 4L3.5 6.5L9 1" stroke="#2d7a45" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="tracking-wide">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="h-px w-full mt-12 mx-auto max-w-xs" style={{ background: "linear-gradient(to right, transparent, #ffee93, transparent)" }} />
    </section>
  )
}
