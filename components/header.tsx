"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleContact = () => {
    const phoneNumber = "+373698773337"
    window.location.href = `tel:${phoneNumber}`
  }

  const handleLogoClick = () => {
    window.location.href = "/"
  }

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <button
              onClick={handleLogoClick}
              className="text-2xl font-bold text-primary hover:text-primary/90 transition-colors"
            >
              PROFICLEAN.MD
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#servicii" className="text-foreground hover:text-primary transition-colors">
              Servicii
            </a>
            <a href="#preturi" className="text-foreground hover:text-primary transition-colors">
              Prețuri
            </a>
            <a href="#despre" className="text-foreground hover:text-primary transition-colors">
              Despre Noi
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </a>
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={handleContact}
              className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>+373 698 77 337</span>
            </button>
            <Button onClick={handleContact} className="bg-primary hover:bg-primary/90">
              Rezervă Acum
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-border">
              <a
                href="#servicii"
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                SERVICII
              </a>
              <a
                href="#preturi"
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                CALCULATOR
              </a>
              <a
                href="#despre"
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                DESPRE NOI
              </a>
              <a
                href="#contact"
                className="block px-3 py-2 text-base font-medium text-foreground hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
              <div className="px-3 py-2">
                <button
                  onClick={handleContact}
                  className="flex items-center space-x-2 text-sm text-muted-foreground mb-2 hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+373 698 77 337</span>
                </button>
                <Button onClick={handleContact} className="w-full bg-primary hover:bg-primary/90">
                  Rezervă Acum
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
