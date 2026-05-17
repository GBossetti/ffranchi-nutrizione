export function Services() {
  const specializzazioni = [
    "Gestione del peso",
    "Nutrizione sportiva",
    "Malattie croniche",
    "Salute digestiva",
    "Benessere generale",
    "Pianificazione pasti",
  ]

  const approccio = [
    {
      title: "Piano su misura",
      description:
        "Nessun protocollo standard. Ogni piano nasce dalle tue abitudini, gusti e obiettivi concreti.",
    },
    {
      title: "Basato sulla scienza",
      description:
        "Approccio clinico aggiornato, non mode alimentari. Solo ciò che la ricerca conferma.",
    },
    {
      title: "Monitoraggio nel tempo",
      description:
        "Aggiustiamo insieme il percorso man mano che il tuo corpo e le tue esigenze cambiano.",
    },
    {
      title: "Supporto completo",
      description:
        "Mente, corpo e stile di vita. Non solo calorie — ma un cambiamento che dura.",
    },
  ]

  return (
    <section id="servizi" className="py-20 md:py-32 bg-background">
      <div className="max-w-5xl mx-auto px-6 space-y-20 md:space-y-28">

        {/* Specializations — minimal dot grid, no emojis */}
        <div className="bg-[#ffc09f] rounded-3xl py-12 px-8 md:px-14 reveal">
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-1 tracking-[0.05em]">
            Le mie specializzazioni
          </h2>
          <p className="text-foreground/55 text-sm mb-10 tracking-wide">
            Approccio personalizzato e basato sull'evidenza per ogni area
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-5">
            {specializzazioni.map((label) => (
              <div key={label} className="flex items-center gap-3">
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: "#3d2b1f", opacity: 0.5 }}
                />
                <span className="text-sm font-medium text-foreground tracking-wide">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* How I work — numbered text cards, no stock images */}
        <div>
          <h2 className="font-display text-3xl md:text-4xl text-foreground mb-12 md:mb-14 tracking-[0.05em] reveal">
            Come lavoro con te
          </h2>
          <div className="grid md:grid-cols-2 gap-x-10">
            {approccio.map((item, index) => (
              <div key={item.title} className="flex items-start gap-5 pb-10 md:pb-12 reveal">
                <span
                  className="font-display text-5xl md:text-6xl leading-none flex-shrink-0 select-none"
                  style={{ color: "#ffc09f" }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="pt-2 border-t border-[#ffc09f]/50 flex-1">
                  <h3 className="font-semibold text-foreground mb-2 tracking-wide text-sm">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed font-light">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
