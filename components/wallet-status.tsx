"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Wallet, AlertTriangle, CheckCircle, ExternalLink } from "lucide-react"
import { useWallet } from "@/hooks/use-wallet"

export function WalletStatus() {
  const { isConnected, address, balance, isCorrectNetwork, isLoading, error, connectWallet, switchToSepolia } =
    useWallet()

  if (!isConnected) {
    return (
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Wallet className="w-5 h-5 text-primary" />
            <span>Connect Your Wallet</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            Connect your MetaMask wallet to participate in the TRND token sale on Ethereum Sepolia testnet.
          </p>
          <Button
            onClick={connectWallet}
            disabled={isLoading}
            className="w-full bg-primary hover:bg-secondary text-primary-foreground"
          >
            <Wallet className="w-4 h-4 mr-2" />
            {isLoading ? "Connecting..." : "Connect MetaMask"}
          </Button>
          {error && <p className="text-destructive text-sm">{error}</p>}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Wallet className="w-5 h-5 text-primary" />
            <span>Wallet Connected</span>
          </div>
          {isCorrectNetwork ? (
            <Badge className="bg-primary/10 text-primary border-primary/20 flex items-center space-x-1">
              <CheckCircle className="w-3 h-3" />
              <span>Sepolia</span>
            </Badge>
          ) : (
            <Badge variant="destructive" className="flex items-center space-x-1">
              <AlertTriangle className="w-3 h-3" />
              <span>Wrong Network</span>
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Address:</span>
            <div className="flex items-center space-x-2">
              <span className="font-mono text-sm">
                {address.slice(0, 6)}...{address.slice(-4)}
              </span>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => window.open(`https://sepolia.etherscan.io/address/${address}`, "_blank")}
                className="h-6 w-6 p-0"
              >
                <ExternalLink className="w-3 h-3" />
              </Button>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Balance:</span>
            <span className="font-medium">{balance} ETH</span>
          </div>
        </div>

        {!isCorrectNetwork && (
          <div className="space-y-2">
            <p className="text-destructive text-sm">
              Please switch to Sepolia testnet to participate in the token sale.
            </p>
            <Button onClick={switchToSepolia} className="w-full bg-primary hover:bg-secondary text-primary-foreground">
              Switch to Sepolia Testnet
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
