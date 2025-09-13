"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Wallet, AlertTriangle, CheckCircle } from "lucide-react"
import { useWallet } from "@/hooks/use-wallet"

export function Header() {
  const { isConnected, address, balance, isCorrectNetwork, isLoading, error, connectWallet, switchToSepolia } =
    useWallet()

  return (
    <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">T</span>
          </div>
          <span className="text-xl font-bold text-foreground">Trendora</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <a href="#overview" className="text-muted-foreground hover:text-primary transition-colors">
            Overview
          </a>
          <a href="#tokenomics" className="text-muted-foreground hover:text-primary transition-colors">
            Tokenomics
          </a>
          <a href="#purchase" className="text-muted-foreground hover:text-primary transition-colors">
            Purchase
          </a>
        </nav>

        <div className="flex items-center space-x-4">
          {isConnected && !isCorrectNetwork && (
            <div className="flex items-center space-x-2">
              <Badge variant="destructive" className="flex items-center space-x-1">
                <AlertTriangle className="w-3 h-3" />
                <span>Wrong Network</span>
              </Badge>
              <Button
                size="sm"
                variant="outline"
                onClick={switchToSepolia}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                Switch to Sepolia
              </Button>
            </div>
          )}

          {isConnected && isCorrectNetwork && (
            <div className="hidden sm:flex items-center space-x-2 text-sm">
              <Badge className="bg-primary/10 text-primary border-primary/20 flex items-center space-x-1">
                <CheckCircle className="w-3 h-3" />
                <span>Sepolia</span>
              </Badge>
              <span className="text-muted-foreground">{balance} ETH</span>
            </div>
          )}

          <Button
            onClick={connectWallet}
            disabled={isLoading}
            className="bg-primary hover:bg-secondary text-primary-foreground"
          >
            <Wallet className="w-4 h-4 mr-2" />
            {isLoading
              ? "Connecting..."
              : isConnected
                ? `${address.slice(0, 6)}...${address.slice(-4)}`
                : "Connect Wallet"}
          </Button>
        </div>
      </div>

      {error && (
        <div className="bg-destructive/10 border-b border-destructive/20 px-4 py-2">
          <p className="text-destructive text-sm text-center">{error}</p>
        </div>
      )}
    </header>
  )
}
