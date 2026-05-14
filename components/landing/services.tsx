export function Services() {
  const specializzazioni = [
    { emoji: "🥗", label: "Gestione del peso" },
    { emoji: "🏃", label: "Nutrizione sportiva" },
    { emoji: "💊", label: "Malattie croniche" },
    { emoji: "🌿", label: "Salute digestiva" },
    { emoji: "🍽️", label: "Benessere generale" },
    { emoji: "📋", label: "Pianificazione pasti" },
  ]

  const approccio = [
    {
      image: "/protein-breakfast-bowl.jpg",
      title: "Piano su misura",
      description:
        "Nessun protocollo standard. Ogni piano nasce dalle tue abitudini, gusti e obiettivi concreti.",
    },
    {
      image: "/meal-prep-containers.jpg",
      title: "Basato sulla scienza",
      description:
        "Approccio clinico aggiornato, non mode alimentari. Solo ciò che la ricerca conferma.",
    },
    {
      image: "/sustainable-weight-loss.jpg",
      title: "Monitoraggio nel tempo",
      description:
        "Aggiustiamo insieme il percorso man mano che il tuo corpo e le tue esigenze cambiano.",
    },
    {
      image: "/gut-health-probiotics.jpg",
      title: "Supporto completo",
      description:
        "Mente, corpo e stile di vita. Non solo calorie — ma un cambiamento che dura.",
    },
  ]

  return (
    <section id="servizi" className="py-16 md:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6 space-y-14">

        {/* Specializations card */}
        <div className="bg-[#ffc09f] rounded-3xl py-10 px-6 md:px-12">
          <h2 className="font-display text-2xl md:text-3xl text-foreground text-center mb-2 tracking-[0.05em]">
            Le mie specializzazioni
          </h2>
          <p className="text-center text-foreground/55 text-sm mb-8 tracking-wide">
            Ogni area con un approccio personalizzato e basato sull'evidenza
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {specializzazioni.map(({ emoji, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 bg-white rounded-full px-5 py-2.5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <span className="text-lg">{emoji}</span>
                <span className="text-sm font-medium text-foreground tracking-wide">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* How I work */}
        <div>
          <h2 className="font-display text-2xl md:text-3xl text-foreground text-center mb-10 tracking-[0.05em]">
            Come lavoro con te
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {approccio.map((item) => (
              <div
                key={item.title}
                className="flex gap-4 items-start pb-6 border-b border-[#ffc09f]/40 group hover:-translate-y-0.5 transition-transform duration-200"
              >
                <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 ring-2 ring-[#ffee93]/60">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1.5 tracking-wide text-sm">{item.title}</h3>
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
