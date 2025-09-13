"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Calculator, Info } from "lucide-react"
import { useWallet } from "@/hooks/use-wallet"
import { TransactionFeedback } from "@/components/transaction-feedback"
import { ContractService, type TransactionStatus } from "@/lib/contract"

interface PurchaseCalculation {
  ethAmount: string
  tokenAmount: string
  usdValue: string
}

export function TokenPurchase() {
  const { isConnected, isCorrectNetwork, balance } = useWallet()
  const [ethAmount, setEthAmount] = useState("")
  const [calculation, setCalculation] = useState<PurchaseCalculation>({
    ethAmount: "0",
    tokenAmount: "0",
    usdValue: "0",
  })
  const [transaction, setTransaction] = useState<TransactionStatus | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  // Mock token price and exchange rate
  const TOKEN_PRICE = 0.001 // ETH per TRND
  const ETH_USD_RATE = 2000 // Mock ETH to USD rate

  const calculatePurchase = (eth: string) => {
    const ethValue = Number.parseFloat(eth) || 0
    const tokens = ethValue / TOKEN_PRICE
    const usdValue = ethValue * ETH_USD_RATE

    setCalculation({
      ethAmount: eth,
      tokenAmount: tokens.toLocaleString(),
      usdValue: usdValue.toFixed(2),
    })
  }

  const handleEthAmountChange = (value: string) => {
    setEthAmount(value)
    calculatePurchase(value)
  }

  const setMaxAmount = () => {
    const maxEth = Math.max(0, Number.parseFloat(balance) - 0.01).toFixed(4) // Leave some ETH for gas
    setEthAmount(maxEth)
    calculatePurchase(maxEth)
  }

  const setPresetAmount = (amount: string) => {
    setEthAmount(amount)
    calculatePurchase(amount)
  }

  const isValidPurchase = () => {
    const ethValue = Number.parseFloat(ethAmount) || 0
    return ethValue >= 0.01 && ethValue <= Number.parseFloat(balance) && isConnected && isCorrectNetwork
  }

  const handlePurchase = async () => {
    if (!isValidPurchase()) return

    setIsProcessing(true)
    const contractService = new ContractService()

    try {
      // Initiate transaction
      const result = await contractService.purchaseTokens(ethAmount)
      setTransaction(result)

      if (result.status === "pending" && result.hash) {
        // Wait for transaction confirmation
        const finalResult = await contractService.waitForTransaction(result.hash)
        setTransaction(finalResult)

        if (finalResult.status === "success") {
          // Reset form on success
          setEthAmount("")
          setCalculation({
            ethAmount: "0",
            tokenAmount: "0",
            usdValue: "0",
          })
        }
      }
    } catch (error: any) {
      setTransaction({
        status: "error",
        error: error.message || "Failed to process transaction",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  const closeTransactionFeedback = () => {
    setTransaction(null)
  }

  return (
    <>
      <section id="purchase" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-balance mb-4">Purchase TRND Tokens</h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
              Join the Trendora ecosystem by purchasing TRND tokens directly with ETH on the Sepolia testnet.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Purchase Form */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <ShoppingCart className="w-5 h-5 text-primary" />
                  <span>Buy TRND Tokens</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {!isConnected || !isCorrectNetwork ? (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">
                      {!isConnected
                        ? "Please connect your wallet to purchase tokens"
                        : "Please switch to Sepolia testnet to continue"}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="eth-amount">Amount (ETH)</Label>
                      <div className="relative">
                        <Input
                          id="eth-amount"
                          type="number"
                          placeholder="0.0"
                          value={ethAmount}
                          onChange={(e) => handleEthAmountChange(e.target.value)}
                          className="pr-16 bg-input border-border text-foreground"
                          step="0.001"
                          min="0.01"
                          disabled={isProcessing}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={setMaxAmount}
                          disabled={isProcessing}
                          className="absolute right-2 top-1/2 -translate-y-1/2 h-6 px-2 text-xs text-primary hover:text-primary-foreground hover:bg-primary"
                        >
                          MAX
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground">Available: {balance} ETH • Minimum: 0.01 ETH</p>
                    </div>

                    {/* Preset Amounts */}
                    <div className="space-y-2">
                      <Label>Quick Select</Label>
                      <div className="flex flex-wrap gap-2">
                        {["0.01", "0.1", "0.5", "1.0"].map((amount) => (
                          <Button
                            key={amount}
                            variant="outline"
                            size="sm"
                            onClick={() => setPresetAmount(amount)}
                            disabled={isProcessing}
                            className="border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary bg-transparent"
                          >
                            {amount} ETH
                          </Button>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    {/* Purchase Summary */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">You pay:</span>
                        <span className="font-medium">{calculation.ethAmount || "0"} ETH</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">You receive:</span>
                        <span className="font-medium text-primary">{calculation.tokenAmount} TRND</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">USD Value:</span>
                        <span className="font-medium">${calculation.usdValue}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Price per token:</span>
                        <span className="font-medium">{TOKEN_PRICE} ETH</span>
                      </div>
                    </div>

                    <Button
                      className="w-full bg-primary hover:bg-secondary text-primary-foreground"
                      disabled={!isValidPurchase() || isProcessing}
                      onClick={handlePurchase}
                      size="lg"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      {isProcessing ? "Processing..." : "Purchase TRND Tokens"}
                    </Button>

                    <div className="flex items-start space-x-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
                      <Info className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <div className="text-xs text-muted-foreground">
                        <p className="mb-1">
                          <strong>Important:</strong> This is a testnet transaction using Sepolia ETH.
                        </p>
                        <p>Tokens will be transferred immediately after successful payment.</p>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Purchase Information */}
            <div className="space-y-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calculator className="w-5 h-5 text-primary" />
                    <span>Token Economics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 rounded-lg bg-primary/5 border border-primary/20">
                      <div className="text-2xl font-bold text-primary">0.001</div>
                      <div className="text-xs text-muted-foreground">ETH per TRND</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-primary/5 border border-primary/20">
                      <div className="text-2xl font-bold text-primary">1B</div>
                      <div className="text-xs text-muted-foreground">Total Supply</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Network:</span>
                      <Badge className="bg-primary/10 text-primary border-primary/20">Ethereum Sepolia</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Contract:</span>
                      <span className="font-mono text-xs">0x1234...5678</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Decimals:</span>
                      <span className="font-medium">18</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Purchase Benefits</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span>Early access to Trendora platform features</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span>Governance voting rights</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span>Exclusive NFT fashion drops</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span>Staking rewards and yield farming</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Transaction Feedback Modal */}
      <TransactionFeedback transaction={transaction} onClose={closeTransactionFeedback} />
    </>
  )
}
