"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

export function HeroSection() {
  const handleContact = () => {
    const phoneNumber = "+373698773337"

    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      // On mobile, open Viber to add contact
      const viberAddContactUrl = `viber://add?number=${phoneNumber.replace("+", "")}`
      window.location.href = viberAddContactUrl
    } else {
      // On desktop, open Viber to add contact
      const viberAddContactUrl = `viber://add?number=${phoneNumber.replace("+", "")}`
      window.open(viberAddContactUrl, "_blank")

      // Fallback message
      setTimeout(() => {
        alert(`Adăugați numărul ${phoneNumber} în contactele Viber pentru a primi oferta gratuită.`)
      }, 1000)
    }
  }

  const handleReserveNow = () => {
    const phoneNumber = "+373698773337"
    window.location.href = `tel:${phoneNumber}`
  }

  const scrollToCalculator = () => {
    document.getElementById("preturi")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative py-20 lg:py-32 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl font-bold text-balance leading-tight">
                Curățenie Profesională la <span className="text-primary">Ușa Ta</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty">
                Servicii de încredere pentru case și oficii în Bălți și suburbii. Recâștigă-ți timpul liber - de
                curățenie ne ocupăm noi.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={handleContact} size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                Obține o Ofertă Gratuită
              </Button>
              <Button
                onClick={handleReserveNow}
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6"
              >
                Rezervă Acum
              </Button>
              <Button
                onClick={scrollToCalculator}
                variant="outline"
                size="lg"
                className="text-lg py-6 bg-transparent tracking-normal opacity-100 px-1.5"
              >
                Calculează Prețul Acum
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Asigurare inclusă</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Companie nouă, servicii profesionale</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">Personal verificat</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
              <img
                src="/professional-cleaning-team-working-in-modern-clean.jpg"
                alt="Echipa profesională de curățenie PROFICLEAN.MD"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating info card */}
            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-lg p-4 shadow-lg max-w-xs">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">PROFICLEAN.MD</span>
              </div>
              <p className="text-sm text-muted-foreground">"Începem cu standarde înalte pentru servicii impecabile."</p>
              <p className="text-xs text-muted-foreground mt-1">- Echipa PROFICLEAN.MD</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
