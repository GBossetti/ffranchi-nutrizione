export function PercheLaNutrizione() {
  const benefits = [
    "Miglioramento della salute fisica",
    "Benessere mentale e umore",
    "Longevità e prevenzione",
    "Gestione del peso durevole",
    "Più energia e autostima",
    "Riduzione dello stress alimentare",
  ]

  return (
    <section id="perche-nutrizione" aria-labelledby="perche-heading" className="py-24 md:py-36 bg-white relative overflow-hidden">
      {/* Gold-tinted BENESSERE watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        aria-hidden
      >
        <span
          className="text-[9rem] md:text-[14rem] font-black tracking-[0.2em] whitespace-nowrap"
          style={{ color: "#ffee93", opacity: 0.35 }}
        >
          BENESSERE
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 id="perche-heading" className="font-display text-3xl md:text-4xl text-foreground text-center mb-14 tracking-[0.05em]">
          Perché affidarsi a una nutrizionista
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-5">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-4 group">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-colors"
                  style={{ backgroundColor: "#adf7b620" }}
                >
                  <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                    <path
                      d="M1 5L4.5 8.5L11 1"
                      stroke="#2d7a45"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-foreground/75 font-medium text-sm tracking-wide">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { src: "/images/chivo_1.png", alt: "Risotto piselli e carote" },
              { src: "/images/chivo_2.png", alt: "Frittata e broccoli" },
              { src: "/images/chivo_3.png", alt: "Filetto di branzino" },
              { src: "/balanced-healthy-plate.jpg", alt: "Piatto bilanciato" },
            ].map(({ src, alt }) => (
              <div
                key={src}
                className="aspect-square rounded-2xl overflow-hidden hover:-translate-y-1 transition-transform duration-300 shadow-sm"
              >
                <img src={src} alt={alt} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
