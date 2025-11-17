'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Database, Lock, CheckCircle, AlertCircle } from 'lucide-react'

const dataSources = [
  { name: 'Hospital Database', status: 'connected', records: '45,230', lastSync: '2 min ago' },
  { name: 'Clinic Network', status: 'connected', records: '23,450', lastSync: '5 min ago' },
  { name: 'Lab Results', status: 'connected', records: '12,890', lastSync: '1 min ago' },
  { name: 'Research Archive', status: 'syncing', records: '8,234', lastSync: 'In progress' },
]

export function DataSources() {
  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Connected Data Sources</CardTitle>
          <CardDescription>Encrypted healthcare data integration points</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {dataSources.map((source) => (
              <div key={source.name} className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center gap-3">
                  <Database className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-semibold text-foreground">{source.name}</p>
                    <p className="text-xs text-muted-foreground">{source.records} records</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2">
                    {source.status === 'connected' ? (
                      <CheckCircle className="w-4 h-4 text-accent" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-primary" />
                    )}
                    <span className="text-xs text-muted-foreground">{source.lastSync}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
