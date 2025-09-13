"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, XCircle, Clock, ExternalLink, AlertCircle } from "lucide-react"
import type { TransactionStatus } from "@/lib/contract"

interface TransactionFeedbackProps {
  transaction: TransactionStatus | null
  onClose: () => void
}

export function TransactionFeedback({ transaction, onClose }: TransactionFeedbackProps) {
  if (!transaction || transaction.status === "idle") {
    return null
  }

  const getStatusIcon = () => {
    switch (transaction.status) {
      case "pending":
        return <Clock className="w-5 h-5 text-primary animate-spin" />
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case "error":
        return <XCircle className="w-5 h-5 text-destructive" />
      default:
        return <AlertCircle className="w-5 h-5 text-muted-foreground" />
    }
  }

  const getStatusBadge = () => {
    switch (transaction.status) {
      case "pending":
        return (
          <Badge className="bg-primary/10 text-primary border-primary/20">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        )
      case "success":
        return (
          <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
            <CheckCircle className="w-3 h-3 mr-1" />
            Success
          </Badge>
        )
      case "error":
        return (
          <Badge variant="destructive">
            <XCircle className="w-3 h-3 mr-1" />
            Failed
          </Badge>
        )
      default:
        return null
    }
  }

  const getStatusMessage = () => {
    switch (transaction.status) {
      case "pending":
        return "Your transaction is being processed on the blockchain. This may take a few minutes."
      case "success":
        return "Congratulations! Your TRND tokens have been successfully purchased and transferred to your wallet."
      case "error":
        return transaction.error || "Transaction failed. Please try again."
      default:
        return ""
    }
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {getStatusIcon()}
              <span>Transaction Status</span>
            </div>
            {getStatusBadge()}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {transaction.status === "pending" && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Processing...</span>
                <span className="text-muted-foreground">Please wait</span>
              </div>
              <Progress value={undefined} className="h-2" />
            </div>
          )}

          <p className="text-muted-foreground text-sm leading-relaxed">{getStatusMessage()}</p>

          {transaction.hash && (
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">Transaction Hash:</div>
              <div className="flex items-center space-x-2 p-2 rounded-lg bg-muted/20 border border-border">
                <span className="font-mono text-xs text-foreground flex-1 truncate">{transaction.hash}</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => window.open(`https://sepolia.etherscan.io/tx/${transaction.hash}`, "_blank")}
                  className="h-6 w-6 p-0"
                >
                  <ExternalLink className="w-3 h-3" />
                </Button>
              </div>
            </div>
          )}

          {transaction.status === "success" && (
            <div className="p-4 rounded-lg bg-green-500/5 border border-green-500/20">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-green-500">Purchase Successful!</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Your TRND tokens will appear in your wallet shortly. You can add the token contract to MetaMask to view
                your balance.
              </p>
            </div>
          )}

          {transaction.status === "error" && (
            <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20">
              <div className="flex items-center space-x-2 mb-2">
                <XCircle className="w-4 h-4 text-destructive" />
                <span className="text-sm font-medium text-destructive">Transaction Failed</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {transaction.error || "The transaction was rejected or failed. Please check your wallet and try again."}
              </p>
            </div>
          )}

          <div className="flex space-x-3">
            {transaction.status !== "pending" && (
              <Button onClick={onClose} className="flex-1 bg-primary hover:bg-secondary text-primary-foreground">
                Close
              </Button>
            )}
            {transaction.hash && (
              <Button
                variant="outline"
                onClick={() => window.open(`https://sepolia.etherscan.io/tx/${transaction.hash}`, "_blank")}
                className="flex-1 border-border text-foreground hover:bg-card bg-transparent"
              >
                View on Etherscan
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
