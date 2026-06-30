"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, ChevronUp } from "lucide-react"

const faqs = [
  {
    question: "Trebuie să fiu acasă în timpul curățeniei?",
    answer:
      "Nu este necesar să fiți acasă. Mulți clienți ne lasă cheile și se întorc la un spațiu curat. Avem asigurare completă și personal verificat pentru siguranța dumneavoastră.",
  },
  {
    question: "Ce produse de curățenie folosiți?",
    answer:
      "Folosim produse profesionale eco-friendly, sigure pentru copii și animale de companie. Dacă aveți preferințe speciale sau alergii, vă rugăm să ne anunțați în avans.",
  },
  {
    question: "Cum se face plata?",
    answer:
      "Acceptăm plata în numerar la finalizarea serviciului sau transfer bancar. Pentru clienții regulați oferim și opțiunea de plată cu cardul.",
  },
  {
    question: "Ce se întâmplă dacă ceva se deteriorează?",
    answer:
      "Avem asigurare completă care acoperă orice daune accidentale. În cazul puțin probabil al unei deteriorări, vom repara sau înlocui obiectul afectat.",
  },
  {
    question: "Cât timp durează curățenia?",
    answer:
      "Durata depinde de mărimea spațiului și tipul de curățenie. În medie: apartament 2 camere - 2-4 ore, casă - 4-7 ore, curățenie post-reparație - 5-9 ore.",
  },
  {
    question: "Puteți curăța în weekend?",
    answer:
      "Da, lucrăm 7 zile din 7, inclusiv în weekend. Programarea pentru weekend se face cu cel puțin 24 de ore în avans.",
  },
  {
    question: "Oferiți servicii regulate?",
    answer:
      "Da, oferim pachete pentru curățenie regulată (săptămânală, bi-săptămânală sau lunară) cu reduceri speciale pentru clienții fideli.",
  },
  {
    question: "Ce zone din Moldova deserviți?",
    answer:
      "Deservim întregul oraș Bălți și suburbiile apropiate. Pentru zone mai îndepărtate, se poate aplica o taxă suplimentară de transport.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">Întrebări Frecvente</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Răspunsuri la cele mai comune întrebări despre serviciile noastre
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg pr-4 text-balance">{faq.question}</h3>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-primary flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  )}
                </div>
              </button>
              {openIndex === index && (
                <CardContent className="pt-0 pb-6">
                  <p className="text-muted-foreground text-pretty leading-relaxed">{faq.answer}</p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground mb-6">Nu ai găsit răspunsul la întrebarea ta?</p>
          <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-lg font-semibold transition-colors">
            Contactează-ne Direct
          </button>
        </div>
      </div>
    </section>
  )
}
