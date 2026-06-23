import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { PricingCalculator } from "@/components/pricing-calculator"
import { WhyChooseUs } from "@/components/why-choose-us"
import { HowItWorks } from "@/components/how-it-works"
import { Testimonials } from "@/components/testimonials"
import { Services } from "@/components/services"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="space-y-0">
        <HeroSection />
        <PricingCalculator />
        <WhyChooseUs />
        <HowItWorks />
        <Testimonials />
        <Services />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
