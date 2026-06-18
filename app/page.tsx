import { Navbar } from "@/components/landing/navbar"
import { Hero } from "@/components/landing/hero"
import { Servicios } from "@/components/landing/servicios"
import { Features } from "@/components/landing/features"
import { Reviews } from "@/components/landing/reviews"
import { CTA } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Servicios />
        <Features />
        <Reviews />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
