'use client'

import { Button } from '@/components/ui/button'
import { useWalletConnection } from '@/hooks/use-wallet-connection'
import { Wallet, LogOut } from 'lucide-react'

export function WalletConnectButton() {
  const { wallet, connectWallet, disconnectWallet, loading } = useWalletConnection()

  if (wallet.isConnected) {
    return (
      <div className="flex items-center gap-2">
        <div className="text-right">
          <p className="text-sm font-semibold text-foreground">
            {wallet.address?.slice(0, 6)}...{wallet.address?.slice(-4)}
          </p>
          <p className="text-xs text-muted-foreground">{wallet.networkName}</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={disconnectWallet}
          className="text-destructive hover:bg-destructive/10"
        >
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    )
  }

  return (
    <Button
      onClick={connectWallet}
      disabled={loading}
      className="bg-primary text-primary-foreground hover:bg-primary/90"
    >
      <Wallet className="w-4 h-4 mr-2" />
      {loading ? 'Connecting...' : 'Connect Wallet'}
    </Button>
  )
}
