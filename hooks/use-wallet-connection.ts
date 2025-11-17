import { useCallback, useState, useEffect } from 'react'

export interface WalletState {
  address: string | null
  isConnected: boolean
  chainId: number | null
  balance: string | null
  networkName: string | null
}

export function useWalletConnection() {
  const [wallet, setWallet] = useState<WalletState>({
    address: null,
    isConnected: false,
    chainId: null,
    balance: null,
    networkName: null,
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Connect wallet
  const connectWallet = useCallback(async () => {
    setLoading(true)
    try {
      // Simulated wallet connection
      // In production, integrate with ethers.js or web3.js
      setWallet({
        address: '0x' + 'a'.repeat(40),
        isConnected: true,
        chainId: 11155111,
        balance: '5.25',
        networkName: 'Sepolia',
      })
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Connection failed')
    } finally {
      setLoading(false)
    }
  }, [])

  // Disconnect wallet
  const disconnectWallet = useCallback(() => {
    setWallet({
      address: null,
      isConnected: false,
      chainId: null,
      balance: null,
      networkName: null,
    })
  }, [])

  // Switch network
  const switchNetwork = useCallback(async (chainId: number) => {
    setLoading(true)
    try {
      const networks: Record<number, string> = {
        11155111: 'Sepolia',
        1: 'Mainnet',
      }
      setWallet((prev) => ({
        ...prev,
        chainId,
        networkName: networks[chainId] || 'Unknown',
      }))
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Network switch failed')
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    wallet,
    connectWallet,
    disconnectWallet,
    switchNetwork,
    loading,
    error,
  }
}
