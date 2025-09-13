import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CompanyOverview } from "@/components/company-overview"
import { TokenSaleDashboard } from "@/components/token-sale-dashboard"
import { TokenPurchase } from "@/components/token-purchase"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <CompanyOverview />
        <TokenSaleDashboard />
        <TokenPurchase />
      </main>
      <Footer />
    </div>
  )
}
