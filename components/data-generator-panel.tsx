'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Play, Download, Trash2 } from 'lucide-react'

interface GenerationStats {
  recordsGenerated: number
  encryptionTypes: Record<string, number>
  totalSize: string
  timeElapsed: number
}

export function DataGeneratorPanel() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [stats, setStats] = useState<GenerationStats | null>(null)
  const [recordCount, setRecordCount] = useState(100)

  const handleGenerateData = async () => {
    setIsGenerating(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setStats({
        recordsGenerated: recordCount,
        encryptionTypes: {
          'AES-256': Math.floor(recordCount * 0.45),
          'FHE-BFV': Math.floor(recordCount * 0.35),
          'FHE-CKKS': Math.floor(recordCount * 0.2),
        },
        totalSize: `${(recordCount * 0.5).toFixed(1)} MB`,
        timeElapsed: 2,
      })
    } finally {
      setIsGenerating(false)
    }
  }

  const handleDownloadData = () => {
    // Simulated download
    const dataStr = JSON.stringify({
      generated: new Date().toISOString(),
      stats,
    })
    const blob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'synthetic-data.json'
    link.click()
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle>Synthetic Data Generator</CardTitle>
        <CardDescription>Generate test data for development and validation</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Number of Records</label>
          <input
            type="number"
            value={recordCount}
            onChange={(e) => setRecordCount(Math.max(1, parseInt(e.target.value) || 100))}
            min="1"
            max="10000"
            className="w-full px-3 py-2 bg-input border border-border rounded-lg text-foreground"
          />
          <p className="text-xs text-muted-foreground">Generate between 1 and 10,000 records</p>
        </div>

        <Button
          onClick={handleGenerateData}
          disabled={isGenerating}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
        >
          <Play className="w-4 h-4 mr-2" />
          {isGenerating ? 'Generating...' : 'Generate Data'}
        </Button>

        {stats && (
          <div className="space-y-4 pt-4 border-t border-border">
            <h3 className="font-semibold text-foreground">Generation Results</h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Records Generated</p>
                <p className="text-lg font-bold text-foreground">{stats.recordsGenerated}</p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Total Size</p>
                <p className="text-lg font-bold text-foreground">{stats.totalSize}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">Encryption Types</p>
              {Object.entries(stats.encryptionTypes).map(([type, count]) => (
                <div key={type} className="flex items-center justify-between">
                  <span className="text-sm text-foreground">{type}</span>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-muted rounded-full h-2 w-24">
                      <div
                        className="bg-accent h-2 rounded-full"
                        style={{ width: `${(count / stats.recordsGenerated) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-foreground">{count}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                onClick={handleDownloadData}
                variant="outline"
                className="flex-1 border-border text-foreground hover:bg-muted"
              >
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button
                onClick={() => setStats(null)}
                variant="outline"
                className="flex-1 border-border text-foreground hover:bg-muted"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
