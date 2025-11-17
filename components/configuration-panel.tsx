'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Save, RefreshCw, Settings } from 'lucide-react'

interface Config {
  encryptionAlgorithm: 'AES-256' | 'FHE-BFV' | 'FHE-CKKS'
  dataRetentionDays: number
  maxQueryTimeout: number
  enableAuditLogging: boolean
  enableAutoBackup: boolean
}

export function ConfigurationPanel() {
  const [config, setConfig] = useState<Config>({
    encryptionAlgorithm: 'FHE-BFV',
    dataRetentionDays: 365,
    maxQueryTimeout: 300,
    enableAuditLogging: true,
    enableAutoBackup: true,
  })

  const [saved, setSaved] = useState(false)

  const handleSaveConfig = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle>System Configuration</CardTitle>
        <CardDescription>Configure FHEVM and encryption settings</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Default Encryption Algorithm
            </label>
            <select
              value={config.encryptionAlgorithm}
              onChange={(e) =>
                setConfig({
                  ...config,
                  encryptionAlgorithm: e.target.value as any,
                })
              }
              className="w-full px-3 py-2 bg-input border border-border rounded-lg text-foreground"
            >
              <option value="AES-256">AES-256</option>
              <option value="FHE-BFV">FHE-BFV (Fully Homomorphic)</option>
              <option value="FHE-CKKS">FHE-CKKS (Approximate Homomorphic)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Data Retention (days)
            </label>
            <input
              type="number"
              value={config.dataRetentionDays}
              onChange={(e) =>
                setConfig({
                  ...config,
                  dataRetentionDays: parseInt(e.target.value) || 365,
                })
              }
              min="1"
              max="3650"
              className="w-full px-3 py-2 bg-input border border-border rounded-lg text-foreground"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Max Query Timeout (seconds)
            </label>
            <input
              type="number"
              value={config.maxQueryTimeout}
              onChange={(e) =>
                setConfig({
                  ...config,
                  maxQueryTimeout: parseInt(e.target.value) || 300,
                })
              }
              min="10"
              max="3600"
              className="w-full px-3 py-2 bg-input border border-border rounded-lg text-foreground"
            />
          </div>

          <div className="space-y-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={config.enableAuditLogging}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    enableAuditLogging: e.target.checked,
                  })
                }
                className="w-4 h-4 rounded border-border"
              />
              <span className="text-sm text-foreground">Enable Audit Logging</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={config.enableAutoBackup}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    enableAutoBackup: e.target.checked,
                  })
                }
                className="w-4 h-4 rounded border-border"
              />
              <span className="text-sm text-foreground">Enable Auto Backup</span>
            </label>
          </div>
        </div>

        <div className="flex gap-2 pt-4 border-t border-border">
          <Button
            onClick={handleSaveConfig}
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Configuration
          </Button>
          <Button
            variant="outline"
            className="flex-1 border-border text-foreground hover:bg-muted"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>

        {saved && (
          <div className="p-3 bg-accent/10 border border-accent rounded-lg">
            <p className="text-sm text-accent font-medium">Configuration saved successfully</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
