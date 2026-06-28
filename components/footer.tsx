"use client"

import { Phone, Mail, MapPin, Facebook, Instagram, Clock } from "lucide-react"

export function Footer() {
  const handleContact = () => {
    const phoneNumber = "+373698773337"

    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      window.location.href = `tel:${phoneNumber}`
    } else {
      const viberUrl = `viber://chat?number=${phoneNumber.replace("+", "")}`
      window.open(viberUrl, "_blank")

      navigator.clipboard.writeText(phoneNumber).then(() => {
        alert(`Numărul de telefon ${phoneNumber} a fost copiat. Puteți suna sau contacta prin Viber.`)
      })
    }
  }

  return (
    <footer id="contact" className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-6xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary">PROFICLEAN.MD</h3>
            <p className="text-muted-foreground text-pretty">
              Servicii profesionale de curățenie în Bălți și împrejurimi. Încredere, calitate și satisfacția clientului sunt prioritățile noastre.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors">
                <Facebook className="h-5 w-5 text-primary" />
              </a>
              <a href="#" className="p-2 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors">
                <Instagram className="h-5 w-5 text-primary" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact</h4>
            <div className="space-y-3">
              <button
                onClick={handleContact}
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>+373 698 77 337</span>
              </button>
              <a
                href="mailto:contact@proficlean.md"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-5 w-5" />
                <span>contact@proficlean.md</span>
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5" />
                <span> Bălți, Moldova</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">SERVICII</h4>
            <div className="space-y-2">
              <a href="#servicii" className="block text-muted-foreground hover:text-primary transition-colors">
                Curățenie Generală
              </a>
              <a href="#servicii" className="block text-muted-foreground hover:text-primary transition-colors">
                Curățenie de Întreținere
              </a>
              <a href="#servicii" className="block text-muted-foreground hover:text-primary transition-colors">
                Curățenie După-Reparație
              </a>
              <a href="#servicii" className="block text-muted-foreground hover:text-primary transition-colors">
                Curățenie Oficii
              </a>
            </div>
          </div>

          {/* Working Hours */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Program</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Clock className="h-5 w-5" />
                <div>
                  <div>Luni - Vineri: 8:00 - 20:00</div>
                  <div>Sâmbătă - Duminică: 9:00 - 18:00</div>
                </div>
              </div>
            </div>
            <div className="pt-4">
              <button
                onClick={handleContact}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold w-full transition-colors"
              >
                Rezervă Acum
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-muted-foreground">
              © 2024 PROFICLEAN.MD. Toate drepturile rezervate.
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Termeni și Condiții
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Politica de Confidențialitate
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
