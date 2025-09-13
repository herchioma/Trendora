"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Coins, TrendingUp, Clock, Users } from "lucide-react"

export function TokenSaleDashboard() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  // Mock data for the IDO
  const tokenData = {
    name: "TRND",
    totalSupply: "1,000,000,000",
    price: "0.001",
    tokensRemaining: "750,000,000",
    tokensSold: "250,000,000",
    progressPercentage: 25,
    raised: "250",
    target: "1000",
  }

  useEffect(() => {
    // Set IDO end date (example: 30 days from now)
    const endDate = new Date()
    endDate.setDate(endDate.getDate() + 30)

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = endDate.getTime() - now

      const days = Math.floor(distance / (1000 * 60 * 60 * 24))
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((distance % (1000 * 60)) / 1000)

      setTimeLeft({ days, hours, minutes, seconds })

      if (distance < 0) {
        clearInterval(timer)
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section id="tokenomics" className="py-20 px-4 bg-card/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">IDO Live Now</Badge>
          <h2 className="text-4xl font-bold text-balance mb-4">Token Sale Details</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
            Join the Trendora revolution by participating in our Initial DEX Offering on Ethereum Sepolia testnet.
          </p>
        </div>

        {/* Countdown Timer */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: "Days", value: timeLeft.days },
            { label: "Hours", value: timeLeft.hours },
            { label: "Minutes", value: timeLeft.minutes },
            { label: "Seconds", value: timeLeft.seconds },
          ].map((item, index) => (
            <Card key={index} className="bg-card border-border text-center">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-primary mb-2">{item.value.toString().padStart(2, "0")}</div>
                <div className="text-sm text-muted-foreground">{item.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Token Sale Progress */}
        <Card className="mb-12 bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span>Sale Progress</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">Tokens Sold</span>
                <span className="text-sm font-medium">{tokenData.progressPercentage}%</span>
              </div>
              <Progress value={tokenData.progressPercentage} className="h-3" />
              <div className="flex justify-between items-center mt-2 text-sm">
                <span className="text-muted-foreground">{tokenData.tokensSold} TRND</span>
                <span className="text-muted-foreground">{tokenData.totalSupply} TRND</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Funds Raised</div>
                <div className="text-2xl font-bold text-primary">{tokenData.raised} ETH</div>
                <div className="text-sm text-muted-foreground">of {tokenData.target} ETH target</div>
              </div>
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Current Price</div>
                <div className="text-2xl font-bold text-primary">{tokenData.price} ETH</div>
                <div className="text-sm text-muted-foreground">per TRND token</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Token Details Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="bg-card border-border hover:border-primary/50 transition-colors group">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Coins className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-card-foreground">Token Details</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Symbol:</span>
                <span className="font-medium">TRND</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Supply:</span>
                <span className="font-medium">{tokenData.totalSupply}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Network:</span>
                <span className="font-medium">Ethereum Sepolia</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Standard:</span>
                <span className="font-medium">ERC-20</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:border-primary/50 transition-colors group">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-card-foreground">Sale Timeline</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Start Date:</span>
                <span className="font-medium">Dec 15, 2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">End Date:</span>
                <span className="font-medium">Jan 15, 2025</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Vesting:</span>
                <span className="font-medium">Immediate</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Min Purchase:</span>
                <span className="font-medium">0.01 ETH</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:border-primary/50 transition-colors group">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-card-foreground">Participation</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Participants:</span>
                <span className="font-medium">1,247</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg Purchase:</span>
                <span className="font-medium">0.2 ETH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Max Purchase:</span>
                <span className="font-medium">10 ETH</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Whitelist:</span>
                <span className="font-medium">Not Required</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
