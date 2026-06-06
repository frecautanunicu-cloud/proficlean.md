import { Calendar, Users, Coffee } from "lucide-react"

const steps = [
  {
    icon: Calendar,
    title: "Alegi Serviciul",
    description: "Selectează data, ora și serviciile dorite online în doar câteva click-uri.",
    step: "01",
  },
  {
    icon: Users,
    title: "Facem Curățenie",
    description: "Echipa noastră de profesioniști sosește la timp cu tot echipamentul necesar.",
    step: "02",
  },
  {
    icon: Coffee,
    title: "Te Relaxezi",
    description: "Bucură-te de un spațiu impecabil și de timpul tău liber reconectat.",
    step: "03",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">Cum Funcționează?</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Un proces simplu în 3 pași pentru o experiență fără griji
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center relative">
              {/* Step number */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg z-10">
                {step.step}
              </div>

              {/* Connecting line (hidden on mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-border -z-10" />
              )}

              <div className="bg-card border border-border rounded-2xl p-8 h-full">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-balance">{step.title}</h3>
                <p className="text-muted-foreground text-pretty">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground mb-6">Gata să începi? Durează doar 60 de secunde!</p>
          <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
            Programează Acum
          </button>
        </div>
      </div>
    </section>
  )
}
