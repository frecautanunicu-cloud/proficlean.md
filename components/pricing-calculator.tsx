"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Home, Building, Minus, Plus, Check } from "lucide-react"

interface ServiceOption {
  id: string
  name: string
  price: number
}

export function PricingCalculator() {
  const [spaceType, setSpaceType] = useState<"apartment" | "house" | "office">("apartment")
  const [rooms, setRooms] = useState(2)
  const [bathrooms, setBathrooms] = useState(1)
  const [kitchens, setKitchens] = useState(1)
  const [dirtinessLevel, setDirtinessLevel] = useState<"light" | "medium" | "heavy">("medium")
  const [cleaningType, setCleaningType] = useState<"general" | "maintenance" | "post-repair">("general")
  const [extraServices, setExtraServices] = useState<string[]>([])
  const [isAdminMode, setIsAdminMode] = useState(false)
  const [adminPassword, setAdminPassword] = useState("")

  const [baseRates, setBaseRates] = useState({
    apartment: { general: 2000, maintenance: 1500, "post-repair": 3000 },
    house: { general: 3000, maintenance: 2600, "post-repair": 3900 },
    office: { general: 6000, maintenance: 4000, "post-repair": 10000 },
  })

  const extraServiceOptions: ServiceOption[] = [
    { id: "windows", name: "Curățat geamuri", price: 500 },
    { id: "fridge", name: "Interior frigider", price: 300 },
    { id: "oven", name: "Cuptor", price: 600 },
    { id: "balcony", name: "Balcon/Terasă", price: 600 },
    { id: "garage", name: "Garaj", price: 800 },
    { id: "carpet", name: "Aspirat covoare", price: 400 },
  ]

  const calculatePrice = () => {
    const basePrice = baseRates[spaceType][cleaningType]
    const roomMultiplier = rooms * 0.3
    const bathroomPrice = bathrooms * 25
    const kitchenPrice = kitchens * 30
    const dirtinessMultiplier = dirtinessLevel === "light" ? 0.8 : dirtinessLevel === "heavy" ? 1.3 : 1
    const extraPrice = extraServices.reduce((sum, serviceId) => {
      const service = extraServiceOptions.find((s) => s.id === serviceId)
      return sum + (service?.price || 0)
    }, 0)

    return Math.round(
      (basePrice * (1 + roomMultiplier) + bathroomPrice + kitchenPrice + extraPrice) * dirtinessMultiplier,
    )
  }

  const toggleExtraService = (serviceId: string) => {
    setExtraServices((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId],
    )
  }

  const handleAdminLogin = () => {
    if (adminPassword === "proficlean2024") {
      setIsAdminMode(true)
      setAdminPassword("")
    } else {
      alert("Parolă incorectă!")
    }
  }

  const handleBooking = () => {
    const price = calculatePrice()
    const selectedServices = extraServices
      .map((serviceId) => {
        const service = extraServiceOptions.find((s) => s.id === serviceId)
        return service ? service.name : ""
      })
      .filter(Boolean)

    const bookingData = {
      spaceType: spaceType === "apartment" ? "Apartament" : spaceType === "house" ? "Casă" : "Oficiu",
      rooms,
      bathrooms,
      kitchens,
      dirtinessLevel: dirtinessLevel === "light" ? "Ușoară" : dirtinessLevel === "heavy" ? "Mare" : "Medie",
      cleaningType:
        cleaningType === "general" ? "Generală" : cleaningType === "maintenance" ? "Întreținere" : "Post-reparație",
      extraServices: selectedServices,
      totalPrice: price,
    }

    sessionStorage.setItem("bookingData", JSON.stringify(bookingData))
    window.location.href = "/booking"
  }

  return (
    <section id="preturi" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">Calculator de Preț</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Obține un preț estimativ în timp real pentru serviciile de curățenie
          </p>

          {!isAdminMode && <div className="mt-6 flex items-center justify-center gap-2"></div>}

          {isAdminMode && (
            <div className="mt-4 p-4 bg-primary/10 rounded-lg">
              <p className="text-sm text-primary font-medium">Mod Administrator Activ - Puteți edita prețurile</p>
              <Button onClick={() => setIsAdminMode(false)} variant="outline" size="sm" className="mt-2">
                Ieșire Admin
              </Button>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                    1
                  </span>
                  Ce tip de spațiu?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { id: "apartment", label: "Apartament", icon: Home },
                    { id: "house", label: "Casă", icon: Home },
                    { id: "office", label: "Oficiu", icon: Building },
                  ].map(({ id, label, icon: Icon }) => (
                    <Button
                      key={id}
                      variant={spaceType === id ? "default" : "outline"}
                      className="h-20 flex-col gap-2"
                      onClick={() => setSpaceType(id as any)}
                    >
                      <Icon className="h-6 w-6" />
                      <span>{label}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                    2
                  </span>
                  Câte camere, băi și bucătării?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Camere</span>
                  <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" onClick={() => setRooms(Math.max(1, rooms - 1))}>
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center font-bold">{rooms}</span>
                    <Button variant="outline" size="sm" onClick={() => setRooms(Math.min(10, rooms + 1))}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Băi</span>
                  <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" onClick={() => setBathrooms(Math.max(1, bathrooms - 1))}>
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center font-bold">{bathrooms}</span>
                    <Button variant="outline" size="sm" onClick={() => setBathrooms(Math.min(5, bathrooms + 1))}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Bucătării</span>
                  <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" onClick={() => setKitchens(Math.max(1, kitchens - 1))}>
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center font-bold">{kitchens}</span>
                    <Button variant="outline" size="sm" onClick={() => setKitchens(Math.min(3, kitchens + 1))}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                    3
                  </span>
                  Gradul de murdărie?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { id: "light", label: "Ușoară", desc: "Curățenie regulată" },
                    { id: "medium", label: "Medie", desc: "Curățenie normală" },
                    { id: "heavy", label: "Mare", desc: "Foarte murdară" },
                  ].map(({ id, label, desc }) => (
                    <Button
                      key={id}
                      variant={dirtinessLevel === id ? "default" : "outline"}
                      className="h-20 flex-col gap-2"
                      onClick={() => setDirtinessLevel(id as any)}
                    >
                      <span className="font-medium">{label}</span>
                      <span className="text-xs opacity-70">{desc}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                    4
                  </span>
                  Ce tip de curățenie?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { id: "general", label: "Curățenie Generală", desc: "Curățenie completă, detaliată" },
                    { id: "maintenance", label: "Curățenie de Întreținere", desc: "Curățenie regulată, rapidă" },
                    { id: "post-repair", label: "După Reparație", desc: "Curățenie după lucrări de construcție" },
                  ].map(({ id, label, desc }) => (
                    <div key={id} className="flex items-center gap-2">
                      <Button
                        variant={cleaningType === id ? "default" : "outline"}
                        className="flex-1 justify-start h-auto p-4"
                        onClick={() => setCleaningType(id as any)}
                      >
                        <div className="text-left">
                          <div className="font-medium">{label}</div>
                          <div className="text-sm opacity-70">{desc}</div>
                        </div>
                      </Button>
                      {isAdminMode && (
                        <Input
                          type="number"
                          value={baseRates[spaceType][id as keyof typeof baseRates.apartment]}
                          onChange={(e) => {
                            const newRates = { ...baseRates }
                            newRates[spaceType][id as keyof typeof baseRates.apartment] =
                              Number.parseInt(e.target.value) || 0
                            setBaseRates(newRates)
                          }}
                          className="w-20"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                    5
                  </span>
                  Servicii Extra
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {extraServiceOptions.map((service) => (
                    <Button
                      key={service.id}
                      variant={extraServices.includes(service.id) ? "default" : "outline"}
                      className="justify-between h-auto p-4"
                      onClick={() => toggleExtraService(service.id)}
                    >
                      <span>{service.name}</span>
                      <Badge variant="secondary">+{service.price} lei</Badge>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Estimare Preț</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary">{calculatePrice()} lei</div>
                  <p className="text-sm text-muted-foreground">preț estimativ</p>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Tip spațiu:</span>
                    <span className="capitalize">
                      {spaceType === "apartment" ? "Apartament" : spaceType === "house" ? "Casă" : "Oficiu"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Camere:</span>
                    <span>{rooms}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Băi:</span>
                    <span>{bathrooms}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bucătării:</span>
                    <span>{kitchens}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Grad murdărie:</span>
                    <span className="capitalize">
                      {dirtinessLevel === "light" ? "Ușoară" : dirtinessLevel === "heavy" ? "Mare" : "Medie"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tip curățenie:</span>
                    <span className="capitalize">
                      {cleaningType === "general"
                        ? "Generală"
                        : cleaningType === "maintenance"
                          ? "Întreținere"
                          : "Post-reparație"}
                    </span>
                  </div>
                  {extraServices.length > 0 && (
                    <div className="pt-2 border-t">
                      <div className="font-medium mb-1">Servicii extra:</div>
                      {extraServices.map((serviceId) => {
                        const service = extraServiceOptions.find((s) => s.id === serviceId)
                        return service ? (
                          <div key={serviceId} className="flex justify-between text-xs">
                            <span>{service.name}</span>
                            <span>+{service.price} lei</span>
                          </div>
                        ) : null
                      })}
                    </div>
                  )}
                </div>

                <Button onClick={handleBooking} className="w-full bg-primary hover:bg-primary/90" size="lg">
                  Rezervă pentru {calculatePrice()} lei
                </Button>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check className="h-4 w-4 text-primary" />
                  <span>Prețul final poate varia în funcție de specificul locuinței</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
