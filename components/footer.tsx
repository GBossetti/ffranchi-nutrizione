import Link from "next/link"
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold mb-4">Dott.ssa Federica Franchi</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Servizi nutrizionali professionali per la salute e il benessere personalizzati. Trasforma la tua vita
              attraverso la nutrizione basata sull'evidenza scientifica.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Informazioni di Contatto</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Email: federica.franchi@nutrizione.it</li>
              <li>Telefono: +39 123 456 7890</li>
              <li>Studio: Via Roma 123, 20100 Milano, Italia</li>
              <li>Orari: Lun - Ven: 9:00 - 18:00</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Seguimi</h4>
            <div className="flex gap-4 flex-wrap">
              <a
                href="#"
                className="rounded-full bg-primary/10 p-2 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="rounded-full bg-primary/10 p-2 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="rounded-full bg-primary/10 p-2 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="rounded-full bg-primary/10 p-2 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Dott.ssa Federica Franchi. Tutti i diritti riservati.</p>
        </div>
      </div>
    </footer>
  )
}
