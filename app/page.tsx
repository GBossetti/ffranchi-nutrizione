import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/landing/hero"
import { PercheLaNutrizione } from "@/components/landing/perche-nutrizione"
import { Services } from "@/components/landing/services"
import { About } from "@/components/landing/about"
import { Testimonials } from "@/components/landing/testimonials"
import { Prenota } from "@/components/landing/prenota"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <PercheLaNutrizione />
        <Services />
        <About />
        <Testimonials />
        <Prenota />
      </main>
      <Footer />
    </div>
  )
}
