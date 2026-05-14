import Link from "next/link"

export function Hero() {
  return (
    <section className="bg-[#ffc09f] relative overflow-hidden pt-16 pb-28 md:pt-24 md:pb-36">
      {/* Subtle gold gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#ffee93]/20 via-transparent to-[#a0ced9]/10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div className="space-y-7">
            <div
              className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-sm text-foreground/60 text-xs font-medium tracking-[0.15em] uppercase px-4 py-2 rounded-full animate-fade-up"
              style={{ animationDelay: "0ms" }}
            >
              Biologa Nutrizionista · Milano
            </div>

            <h1
              className="font-display text-5xl md:text-6xl lg:text-[4rem] text-foreground leading-[1.15] tracking-[0.03em] animate-fade-up"
              style={{ animationDelay: "150ms" }}
            >
              Nutrizione
              <br />
              <span className="text-[#3d6b78]">personalizzata,</span>
              <br />
              risultati reali.
            </h1>

            <p
              className="text-base text-foreground/65 leading-relaxed max-w-md font-light animate-fade-up"
              style={{ animationDelay: "300ms" }}
            >
              Consulenze su misura per le tue esigenze — gestione del peso,
              nutrizione sportiva e benessere duraturo. Con metodo scientifico
              e attenzione alla persona.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-3 pt-1 animate-fade-up"
              style={{ animationDelay: "450ms" }}
            >
              <Link
                href="#prenota"
                className="inline-flex items-center justify-center bg-[#3d2b1f] text-white font-medium px-7 py-3.5 rounded-full hover:bg-[#5a3e2e] transition-colors duration-200 text-sm tracking-wide"
              >
                Prenota una consulenza
              </Link>
              <Link
                href="#chi-sono"
                className="inline-flex items-center justify-center bg-white/60 backdrop-blur-sm text-foreground font-medium px-7 py-3.5 rounded-full hover:bg-white/80 transition-colors duration-200 text-sm tracking-wide"
              >
                Scopri di più
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative gold ring behind photo */}
              <div className="absolute inset-0 rounded-full bg-[#ffee93]/40 scale-[1.08]" />
              <div className="w-72 h-72 md:w-[340px] md:h-[340px] rounded-full overflow-hidden shadow-2xl relative z-10 ring-4 ring-white/60">
                <img
                  src="/images/design-mode/image.png"
                  alt="Dott.ssa Federica Franchi"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg px-5 py-3.5 flex items-center gap-3 z-20">
                <div className="w-8 h-8 rounded-full bg-[#a0ced9]/40 flex items-center justify-center text-[#3d6b78] font-bold text-xs">
                  10+
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground leading-none">Anni di esperienza</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Nutrizionista certificata</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-[#fcf5c7] rounded-2xl shadow-lg px-5 py-3.5 z-20">
                <p className="text-xs font-semibold text-foreground leading-none">500+</p>
                <p className="text-xs text-muted-foreground mt-0.5">Pazienti seguiti</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden" style={{ lineHeight: 0 }}>
        <svg
          viewBox="0 0 1440 70"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: "70px" }}
        >
          <path
            d="M0,35 C240,70 480,0 720,35 C960,70 1200,0 1440,35 L1440,70 L0,70 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  )
}
