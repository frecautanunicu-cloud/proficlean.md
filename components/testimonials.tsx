"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Ana Popescu",
    location: "Chișinău, Centru",
    text: "Cea mai bună experiență de curățenie pe care am avut-o vreodată! Echipa a fost punctuală, profesionistă și foarte atentă la detalii. Casa arată impecabil!",
    service: "Curățenie Generală",
  },
  {
    name: "Mihai Ionescu",
    location: "Chișinău, Botanica",
    text: "Serviciu excepțional! Am programat curățenia online foarte ușor, iar echipa a sosit exact la timp. Recomand cu încredere!",
    service: "Curățenie de Întreținere",
  },
  {
    name: "Elena Rusu",
    location: "Chișinău, Râșcani",
    text: "După renovarea apartamentului, PROFICLEAN.MD a făcut minuni! Au curățat totul perfect, inclusiv praful de construcție. Mulțumesc!",
    service: "Curățenie Post-Reparație",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">Ce Spun Clienții Noștri</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Feedback autentic de la clienții noștri din Bălți.
          </p>
        </div>

        {/* Testimonial Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-8 lg:p-12">
                <Quote className="h-12 w-12 text-primary/30 mb-6" />

                <div className="mb-6">
                  <p className="text-lg lg:text-xl text-pretty leading-relaxed">"{testimonials[currentIndex].text}"</p>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-lg">{testimonials[currentIndex].name}</div>
                    <div className="text-muted-foreground">{testimonials[currentIndex].location}</div>
                    <div className="text-sm text-primary font-medium mt-1">{testimonials[currentIndex].service}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={prevTestimonial}
                      className="rounded-full bg-transparent"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={nextTestimonial}
                      className="rounded-full bg-transparent"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Vrei să fii următorul client mulțumit?</p>
          <Button
            onClick={() => {
              const phoneNumber = "+373698773337"
              if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
                window.location.href = `tel:${phoneNumber}`
              } else {
                const viberUrl = `viber://chat?number=${phoneNumber.replace("+", "")}`
                window.open(viberUrl, "_blank")
                navigator.clipboard.writeText(phoneNumber).then(() => {
                  alert(`Numărul ${phoneNumber} a fost copiat. Contactați prin Viber sau telefon.`)
                })
              }
            }}
            className="gap-2 bg-primary hover:bg-primary/90"
          >
            Contactează-ne Acum
          </Button>
        </div>
      </div>
    </section>
  )
}
