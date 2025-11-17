'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Search, Play, Save } from 'lucide-react'

export function QueryBuilder() {
  const [queryText, setQueryText] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [executing, setExecuting] = useState(false)

  const sampleQueries = [
    { name: 'Patient Count', query: 'SELECT COUNT(*) FROM patients WHERE encrypted = true' },
    { name: 'Avg Heart Rate', query: 'SELECT AVG(heart_rate) FROM vitals WHERE date > NOW() - INTERVAL 7 DAY' },
    { name: 'Recent Labs', query: 'SELECT * FROM lab_results ORDER BY date DESC LIMIT 10' },
  ]

  const handleExecuteQuery = async () => {
    setExecuting(true)
    try {
      // Simulated query execution on encrypted data
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setResults([
        { column: 'Result', value: 'Query executed on encrypted data' },
        { column: 'Execution Time', value: '245ms' },
        { column: 'Rows Processed', value: '1,234' },
      ])
    } finally {
      setExecuting(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>FHEVM Query Builder</CardTitle>
          <CardDescription>Execute queries on encrypted healthcare data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <textarea
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="Enter your encrypted data query here..."
            className="w-full h-32 p-3 bg-input text-foreground border border-border rounded-lg font-mono text-sm resize-none"
          />
          <div className="flex gap-2">
            <Button
              onClick={handleExecuteQuery}
              disabled={!queryText || executing}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Play className="w-4 h-4 mr-2" />
              {executing ? 'Executing...' : 'Execute'}
            </Button>
            <Button variant="outline" className="border-border text-foreground hover:bg-muted">
              <Save className="w-4 h-4 mr-2" />
              Save Query
            </Button>
          </div>
        </CardContent>
      </Card>

      {results.length > 0 && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base">Query Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {results.map((result, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center p-3 bg-muted/50 rounded-lg border border-border"
                >
                  <span className="text-sm text-muted-foreground">{result.column}</span>
                  <span className="text-sm font-semibold text-foreground">{result.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-base">Sample Queries</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {sampleQueries.map((sample) => (
            <button
              key={sample.name}
              onClick={() => setQueryText(sample.query)}
              className="w-full text-left p-3 rounded-lg bg-muted/50 hover:bg-muted border border-border transition-colors"
            >
              <p className="text-sm font-semibold text-foreground">{sample.name}</p>
              <p className="text-xs text-muted-foreground truncate">{sample.query}</p>
            </button>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
