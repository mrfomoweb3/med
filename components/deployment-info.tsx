'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, AlertCircle, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function DeploymentInfo() {
  const deploymentInfo = {
    version: '1.0.0',
    network: 'Sepolia Testnet',
    chainId: 11155111,
    contractAddress: '0x' + 'a'.repeat(40),
    deployedAt: new Date().toISOString(),
    status: 'healthy',
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle>Deployment Information</CardTitle>
        <CardDescription>Current system status and configuration</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-accent" />
          <span className="text-sm text-foreground">System Status: <strong>Healthy</strong></span>
        </div>

        <div className="space-y-3 pt-4 border-t border-border">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Version</p>
            <p className="text-sm font-mono text-foreground">{deploymentInfo.version}</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Network</p>
            <p className="text-sm text-foreground">{deploymentInfo.network} (Chain ID: {deploymentInfo.chainId})</p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Contract Address</p>
            <div className="flex items-center gap-2">
              <p className="text-sm font-mono text-foreground truncate">{deploymentInfo.contractAddress}</p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(deploymentInfo.contractAddress)}
                className="text-muted-foreground hover:text-foreground"
              >
                <Copy className="w-3 h-3" />
              </Button>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Deployed</p>
            <p className="text-sm text-foreground">{new Date(deploymentInfo.deployedAt).toLocaleString()}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
