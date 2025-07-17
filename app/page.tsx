import { Header } from "@/components/cultbox/header"
import { Hero } from "@/components/cultbox/hero"
import { Features } from "@/components/cultbox/features"
import { Comparison } from "@/components/cultbox/comparison"
import { Workflow } from "@/components/cultbox/workflow"
import { Pricing } from "@/components/cultbox/pricing"
import { Faq } from "@/components/cultbox/faq"
import { Cta } from "@/components/cultbox/cta"
import { Footer } from "@/components/cultbox/footer"

export default function CultboxLandingPage() {
  return (
    <div className="bg-white text-gray-800 font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <Features />
        <Comparison />
        <Workflow />
        {/* <Pricing /> */}
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
