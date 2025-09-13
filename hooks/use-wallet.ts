"use client"

import { useState, useEffect, useCallback } from "react"

declare global {
  interface Window {
    ethereum?: any
  }
}

export interface WalletState {
  isConnected: boolean
  address: string
  balance: string
  chainId: string
  isCorrectNetwork: boolean
}

export function useWallet() {
  const [walletState, setWalletState] = useState<WalletState>({
    isConnected: false,
    address: "",
    balance: "0",
    chainId: "",
    isCorrectNetwork: false,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Sepolia testnet chain ID
  const SEPOLIA_CHAIN_ID = "0xaa36a7"

  const checkConnection = useCallback(async () => {
    if (typeof window.ethereum !== "undefined") {
      try {
        const accounts = await window.ethereum.request({ method: "eth_accounts" })
        const chainId = await window.ethereum.request({ method: "eth_chainId" })

        if (accounts.length > 0) {
          const balance = await window.ethereum.request({
            method: "eth_getBalance",
            params: [accounts[0], "latest"],
          })

          setWalletState({
            isConnected: true,
            address: accounts[0],
            balance: (Number.parseInt(balance, 16) / 1e18).toFixed(4),
            chainId,
            isCorrectNetwork: chainId === SEPOLIA_CHAIN_ID,
          })
        }
      } catch (err) {
        console.error("Error checking connection:", err)
      }
    }
  }, [SEPOLIA_CHAIN_ID])

  const connectWallet = async () => {
    if (typeof window.ethereum === "undefined") {
      setError("MetaMask is not installed. Please install MetaMask to continue.")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" })
      const chainId = await window.ethereum.request({ method: "eth_chainId" })

      if (chainId !== SEPOLIA_CHAIN_ID) {
        await switchToSepolia()
      }

      const balance = await window.ethereum.request({
        method: "eth_getBalance",
        params: [accounts[0], "latest"],
      })

      setWalletState({
        isConnected: true,
        address: accounts[0],
        balance: (Number.parseInt(balance, 16) / 1e18).toFixed(4),
        chainId,
        isCorrectNetwork: chainId === SEPOLIA_CHAIN_ID,
      })
    } catch (err: any) {
      setError(err.message || "Failed to connect wallet")
    } finally {
      setIsLoading(false)
    }
  }

  const switchToSepolia = async () => {
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: SEPOLIA_CHAIN_ID }],
      })
    } catch (switchError: any) {
      // This error code indicates that the chain has not been added to MetaMask
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: SEPOLIA_CHAIN_ID,
                chainName: "Sepolia Testnet",
                nativeCurrency: {
                  name: "Sepolia ETH",
                  symbol: "ETH",
                  decimals: 18,
                },
                rpcUrls: ["https://sepolia.infura.io/v3/"],
                blockExplorerUrls: ["https://sepolia.etherscan.io/"],
              },
            ],
          })
        } catch (addError) {
          throw new Error("Failed to add Sepolia network")
        }
      } else {
        throw switchError
      }
    }
  }

  const disconnectWallet = () => {
    setWalletState({
      isConnected: false,
      address: "",
      balance: "0",
      chainId: "",
      isCorrectNetwork: false,
    })
  }

  useEffect(() => {
    checkConnection()

    if (typeof window.ethereum !== "undefined") {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnectWallet()
        } else {
          checkConnection()
        }
      }

      const handleChainChanged = () => {
        checkConnection()
      }

      window.ethereum.on("accountsChanged", handleAccountsChanged)
      window.ethereum.on("chainChanged", handleChainChanged)

      return () => {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged)
        window.ethereum.removeListener("chainChanged", handleChainChanged)
      }
    }
  }, [checkConnection])

  return {
    ...walletState,
    isLoading,
    error,
    connectWallet,
    disconnectWallet,
    switchToSepolia,
  }
}
