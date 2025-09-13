import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative py-20 px-4 text-center">
      <div className="container mx-auto max-w-4xl">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-card border border-border mb-8">
          <Sparkles className="w-4 h-4 text-primary mr-2" />
          <span className="text-sm text-muted-foreground">IDO Live on Ethereum Sepolia</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-balance mb-6">
          Fashion Meets
          <span className="text-primary"> Blockchain</span>
        </h1>

        <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto leading-relaxed">
          Join the revolution where style meets technology. Trendora is pioneering the future of fashion through
          blockchain innovation and decentralized ownership.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-primary hover:bg-secondary text-primary-foreground px-8">
            Purchase TRND Tokens
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button variant="outline" size="lg" className="border-border text-foreground hover:bg-card bg-transparent">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  )
}
