import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home, Building, Wrench, Sparkles } from "lucide-react"

const services = [
  {
    icon: Sparkles,
    title: "Curățenie Generală",
    description: "Curățenie completă și detaliată pentru întreaga locuință sau oficiu.",
    features: [
      "Aspirat și șters toate suprafețele",
      "Curățat bucătăria și baia în detaliu",
      "Șters praful de pe toate mobilele",
      "Curățat geamurile interior",
    ],
    image: "/sparkling-clean-modern-living-room-with-profession.jpg",
  },
  {
    icon: Home,
    title: "Curățenie de Întreținere",
    description: "Curățenie regulată pentru menținerea unui spațiu curat și ordonat.",
    features: [
      "Curățenie rapidă și eficientă",
      "Focalizare pe zonele cu trafic intens",
      "Menținerea standardelor de curățenie",
      "Program flexibil (săptămânal/lunar)",
    ],
    image: "/tidy-organized-home-interior-with-maintenance-clea.jpg",
  },
  {
    icon: Wrench,
    title: "Curățenie Post-Reparație",
    description: "Curățenie specializată după lucrări de construcție sau renovare.",
    features: [
      "Îndepărtarea prafului de construcție",
      "Curățarea urmelor de vopsea/adeziv",
      "Aspirarea detaliată a tuturor spațiilor",
      "Pregătirea pentru locuire",
    ],
    image: "/clean-renovated-room-after-construction-cleaning.jpg",
  },
  {
    icon: Building,
    title: "Curățenie Oficii",
    description: "Servicii profesionale de curățenie pentru spații comerciale și oficii.",
    features: [
      "Curățenie în afara orelor de lucru",
      "Dezinfectarea suprafețelor",
      "Curățarea zonelor comune",
      "Servicii personalizate",
    ],
    image: "/clean-modern-office-space-with-professional-cleani.jpg",
  },
]

export function Services() {
  return (
    <section id="servicii" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">Serviciile Noastre</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Soluții complete de curățenie adaptate nevoilor tale specifice
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-pretty">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                >
                  Vezi Detalii
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground mb-6">Nu găsești serviciul de care ai nevoie?</p>
          <Button className="bg-primary hover:bg-primary/90">Contactează-ne pentru Ofertă Personalizată</Button>
        </div>
      </div>
    </section>
  )
}
