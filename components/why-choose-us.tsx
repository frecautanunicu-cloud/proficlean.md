import { Shield, CheckCircle, Leaf, Clock, Award, Users } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Personal Verificat și de Încredere",
    description: "Toți angajații noștri trec printr-o verificare riguroasă și sunt asigurați.",
  },
  {
    icon: CheckCircle,
    title: "Garanția Satisfacției 100%",
    description: "Nu ești mulțumit? Revenim și curățăm gratuit în 24 de ore.",
  },
  {
    icon: Leaf,
    title: "Produse Eco-Friendly",
    description: "Folosim soluții sigure pentru familia și animalele tale de companie.",
  },
  {
    icon: Clock,
    title: "Flexibilitate Maximă",
    description: "Programează online curățenia în doar 60 de secunde, 7 zile din 7.",
  },
  {
    icon: Award,
    title: "Echipament Profesional",
    description: "Aducem tot echipamentul necesar - tu nu trebuie să îți faci griji de nimic.",
  },
  {
    icon: Users,
    title: "Companie Nouă, Standarde Înalte",
    description: "Începem cu cele mai înalte standarde pentru a oferi servicii impecabile.",
  },
]

export function WhyChooseUs() {
  return (
    <section id="despre" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">De Ce Să Ne Alegi Pe Noi?</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Construim încrederea prin servicii de calitate și atenție la detalii
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-balance">{feature.title}</h3>
              <p className="text-muted-foreground text-pretty">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Stats - Updated for new company */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-4xl font-bold text-primary mb-2">100%</div>
            <div className="text-muted-foreground">Dedicare Calitate</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">2023</div>
            <div className="text-muted-foreground">Companie Nouă</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">24h</div>
            <div className="text-muted-foreground">Timp Răspuns</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">7/7</div>
            <div className="text-muted-foreground">Zile Disponibile</div>
          </div>
        </div>
      </div>
    </section>
  )
}
