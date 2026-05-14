export function About() {
  const credentials = [
    "Biologa Nutrizionista iscritta all'Albo",
    "Laurea Magistrale in Scienze della Nutrizione",
    "10+ anni di esperienza clinica",
    "Specialista in nutrizione clinica e sportiva",
    "Membro Ordine Nazionale dei Biologi",
    "Associazione Italiana di Dietetica e Nutrizione Clinica",
  ]

  return (
    <section id="chi-sono" className="relative bg-white overflow-hidden">

      {/* Peach wave top */}
      <div className="bg-[#ffc09f] h-24 md:h-32 relative">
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
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-24 md:pb-36 -mt-4">

        <div className="grid lg:grid-cols-2 gap-10 items-center mb-14">

          {/* Warm dark card */}
          <div className="rounded-2xl p-8 md:p-10 text-white" style={{ backgroundColor: "#3d2b1f" }}>
            <p className="text-xs font-medium tracking-[0.2em] uppercase mb-4" style={{ color: "#ffee93", opacity: 0.8 }}>
              La tua
            </p>
            <h2 className="font-display text-4xl md:text-5xl leading-tight tracking-[0.06em]">
              Biologa
              <br />
              Nutrizionista
            </h2>
            <div className="mt-6 w-12 h-px" style={{ backgroundColor: "#ffee93", opacity: 0.4 }} />
            <p className="mt-4 text-sm tracking-wide" style={{ opacity: 0.6 }}>
              Dott.ssa Federica Franchi
            </p>
          </div>

          {/* Photo with decorative rings */}
          <div className="flex justify-center">
            <div className="relative w-64 h-64 md:w-72 md:h-72">
              <div className="absolute inset-0 rounded-full border-2 scale-[1.12]" style={{ borderColor: "#a0ced9", opacity: 0.5 }} />
              <div className="absolute inset-0 rounded-full border scale-[1.25]" style={{ borderColor: "#ffee93", opacity: 0.4 }} />
              <img
                src="/images/design-mode/image.png"
                alt="Dott.ssa Federica Franchi"
                className="w-full h-full rounded-full object-cover object-top relative z-10 shadow-xl"
              />
            </div>
          </div>
        </div>

        {/* Bio + credentials */}
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-4 text-muted-foreground leading-relaxed text-sm font-light">
            <p>
              Credo che la nutrizione non sia uguale per tutti. Ogni persona ha esigenze,
              preferenze e obiettivi unici. Il mio approccio combina la scienza nutrizionale
              basata sull'evidenza con cambiamenti pratici e sostenibili dello stile di vita
              che si integrano perfettamente nella tua routine quotidiana.
            </p>
            <p>
              Che tu stia gestendo una condizione cronica, ottimizzando le prestazioni atletiche
              o semplicemente cercando di sentirti al meglio — sono qui per guidarti in ogni
              fase del percorso con competenza e supporto personalizzato.
            </p>
          </div>

          <ul className="space-y-3.5">
            {credentials.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: "#ffc09f", border: "2px solid #e8825a" }} />
                <span className="text-sm text-muted-foreground leading-relaxed font-light">{item}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  )
}
