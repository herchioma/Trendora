import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, Users, Gem, Zap } from "lucide-react"

export function CompanyOverview() {
  const features = [
    {
      icon: Target,
      title: "Vision",
      description:
        "To revolutionize the fashion industry by creating a decentralized ecosystem where creators, brands, and consumers can interact directly through blockchain technology.",
    },
    {
      icon: Zap,
      title: "Mission",
      description:
        "Empowering fashion enthusiasts with true ownership of digital assets while providing sustainable and transparent supply chain solutions.",
    },
    {
      icon: Gem,
      title: "Products & Services",
      description:
        "NFT fashion collections, virtual try-on experiences, sustainable fashion marketplace, and blockchain-verified authenticity certificates.",
    },
    {
      icon: Users,
      title: "Target Audience",
      description:
        "Fashion-forward millennials and Gen Z consumers who value sustainability, authenticity, and digital ownership in their fashion choices.",
    },
  ]

  return (
    <section id="overview" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-balance mb-4">About Trendora</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
            Pioneering the intersection of fashion and blockchain technology to create unprecedented value for creators
            and consumers alike.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary/50 transition-colors group">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-card-foreground">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
          <h3 className="text-2xl font-bold text-center mb-4">Unique Value Proposition</h3>
          <p className="text-center text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
            Trendora combines cutting-edge blockchain technology with sustainable fashion practices, offering verified
            authenticity, true digital ownership, and direct creator-to-consumer relationships that eliminate
            traditional fashion industry intermediaries.
          </p>
        </div>
      </div>
    </section>
  )
}
