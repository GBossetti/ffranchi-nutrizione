'use client'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"

const testimonials = [
  {
    name: "Giulia Rossi",
    role: "Maratoneta",
    content:
      "Il piano nutrizionale sportivo mi ha aiutato a raggiungere il mio record personale nell'ultima maratona. La Dott.ssa Franchi comprende davvero le esigenze uniche degli atleti.",
    rating: 5,
  },
  {
    name: "Alessandro Ferrari",
    role: "Percorso di perdita di peso",
    content:
      "Ho perso 20 kg e li ho mantenuti per oltre un anno. Mi ha insegnato a costruire un rapporto sano con il cibo piuttosto che seguire un'altra dieta restrittiva.",
    rating: 5,
  },
  {
    name: "Laura Conti",
    role: "Professionista",
    content:
      "Ha reso la pianificazione dei pasti semplice e adattata al mio programma frenetico. Ho più energia, dormo meglio e mi sento finalmente in controllo della mia salute.",
    rating: 5,
  },
  {
    name: "Marco Bianchi",
    role: "Diabete di Tipo 2",
    content:
      "Dopo 6 mesi i miei livelli di emoglobina glicata sono migliorati notevolmente. Il suo approccio pratico ha reso la gestione del diabete attraverso la dieta davvero possibile.",
    rating: 5,
  },
  {
    name: "Chiara Romano",
    role: "Sindrome dell'Intestino Irritabile",
    content:
      "Dopo anni di problemi digestivi, mi ha aiutato a identificare gli alimenti scatenanti e costruire un piano sostenibile. La qualità di vita è migliorata enormemente.",
    rating: 5,
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${count} su 5 stelle`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 13 13" fill="#ffee93">
          <path d="M6.5 1L7.99 4.64L12 5.01L9.1 7.6L9.97 11.5L6.5 9.39L3.03 11.5L3.9 7.6L1 5.01L5.01 4.64L6.5 1Z" />
        </svg>
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section id="testimonianze" className="py-24 md:py-32" style={{ backgroundColor: "#fcf5c7" }}>
      <div className="max-w-6xl mx-auto px-6 mb-10">
        <h2 className="font-display text-3xl md:text-4xl text-foreground tracking-[0.05em]">
          Cosa dicono i miei pazienti
        </h2>
      </div>

      <div className="max-w-6xl mx-auto px-10 md:px-16">
        <Carousel opts={{ align: "start", loop: false }}>
          <CarouselContent>
            {testimonials.map((t) => (
              <CarouselItem key={t.name} className="basis-[85%] md:basis-1/3">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#ffc09f]/20 h-full">
                  <Stars count={t.rating} />
                  <p className="text-sm text-muted-foreground leading-relaxed mt-4 mb-5 font-light">
                    "{t.content}"
                  </p>
                  <div>
                    <p className="font-semibold text-foreground text-sm tracking-wide">{t.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 tracking-wide">{t.role}</p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="bg-[#3d2b1f] border-[#3d2b1f] text-white hover:bg-[#5a3e2e] hover:border-[#5a3e2e] disabled:opacity-30" />
          <CarouselNext className="bg-[#3d2b1f] border-[#3d2b1f] text-white hover:bg-[#5a3e2e] hover:border-[#5a3e2e] disabled:opacity-30" />
        </Carousel>
      </div>
    </section>
  )
}
