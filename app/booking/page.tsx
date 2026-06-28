"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Check } from "lucide-react"

interface BookingData {
  spaceType: string
  rooms: number
  bathrooms: number
  kitchens: number
  dirtinessLevel: string
  cleaningType: string
  extraServices: string[]
  totalPrice: number
}

export default function BookingPage() {
  const [bookingData, setBookingData] = useState<BookingData | null>(null)
  const [formData, setFormData] = useState({
    nume: "",
    prenume: "",
    email: "",
    localitate: "",
    raion: "",
    observatii: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    const storedData = sessionStorage.getItem("bookingData")
    if (storedData) {
      setBookingData(JSON.parse(storedData))
    }
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Create email content
    const emailContent = `
Rezervare Nouă - PROFICLEAN.MD

DETALII CLIENT:
Nume: ${formData.nume}
Prenume: ${formData.prenume}
Email: ${formData.email}
Localitate: ${formData.localitate}
Raion: ${formData.raion}

DETALII SERVICIU:
Tip spațiu: ${bookingData?.spaceType}
Camere: ${bookingData?.rooms}
Băi: ${bookingData?.bathrooms}
Bucătării: ${bookingData?.kitchens}
Grad murdărie: ${bookingData?.dirtinessLevel}
Tip curățenie: ${bookingData?.cleaningType}
Servicii extra: ${bookingData?.extraServices.join(", ") || "Niciuna"}

PREȚ TOTAL: ${bookingData?.totalPrice} lei

OBSERVAȚII:
${formData.observatii || "Niciuna"}

---
Trimis de pe site-ul PROFICLEAN.MD
    `

    // Create mailto link
    const subject = encodeURIComponent(`Rezervare Curățenie - ${formData.nume} ${formData.prenume}`)
    const body = encodeURIComponent(emailContent)
    const mailtoLink = `mailto:frecautanunicu@gmail.com?subject=${subject}&body=${body}`

    // Open email client
    window.location.href = mailtoLink

    setIsSubmitted(true)
    setIsSubmitting(false)
  }

  const handleBackToHome = () => {
    window.location.href = "/"
  }

  if (!bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground mb-4">Nu s-au găsit detalii de rezervare.</p>
            <Button onClick={handleBackToHome}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Înapoi la Calculator
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Rezervare Trimisă!</h2>
            <p className="text-muted-foreground mb-4">
              Rezervarea dumneavoastră a fost trimisă prin email. Vă vom contacta în curând pentru confirmare.
            </p>
            <Button onClick={handleBackToHome} className="w-full">
              Înapoi la Pagina Principală
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="mb-6">
          <Button variant="outline" onClick={handleBackToHome}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Înapoi
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Booking Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Rezumatul Rezervării</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-primary">{bookingData.totalPrice} lei</div>
                <p className="text-sm text-muted-foreground">preț total estimativ</p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">Tip spațiu:</span>
                  <span>{bookingData.spaceType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Camere:</span>
                  <span>{bookingData.rooms}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Băi:</span>
                  <span>{bookingData.bathrooms}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Bucătării:</span>
                  <span>{bookingData.kitchens}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Grad murdărie:</span>
                  <span>{bookingData.dirtinessLevel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Tip curățenie:</span>
                  <span>{bookingData.cleaningType}</span>
                </div>
                {bookingData.extraServices.length > 0 && (
                  <div className="pt-2 border-t">
                    <div className="font-medium mb-2">Servicii extra:</div>
                    {bookingData.extraServices.map((service, index) => (
                      <div key={index} className="text-xs text-muted-foreground">
                        • {service}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Booking Form */}
          <Card>
            <CardHeader>
              <CardTitle>Confirmați Rezervarea</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="nume">Nume *</Label>
                    <Input id="nume" name="nume" value={formData.nume} onChange={handleInputChange} required />
                  </div>
                  <div>
                    <Label htmlFor="prenume">Prenume *</Label>
                    <Input id="prenume" name="prenume" value={formData.prenume} onChange={handleInputChange} required />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="localitate">Localitate *</Label>
                    <Input
                      id="localitate"
                      name="localitate"
                      value={formData.localitate}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="raion">Raion *</Label>
                    <Input id="raion" name="raion" value={formData.raion} onChange={handleInputChange} required />
                  </div>
                </div>

                <div>
                  <Label htmlFor="observatii">Observații suplimentare</Label>
                  <Textarea
                    id="observatii"
                    name="observatii"
                    value={formData.observatii}
                    onChange={handleInputChange}
                    placeholder="Detalii suplimentare despre curățenie..."
                    rows={3}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Se trimite..." : "Expediază Rezervarea"}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Rezervarea va fi trimisă prin email pentru confirmare. Vă vom contacta în curând.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
