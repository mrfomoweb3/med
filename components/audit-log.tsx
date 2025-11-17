'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, AlertCircle, Lock, Unlock } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { useState } from 'react'

interface AuditEntry {
  id: string
  action: string
  user: string
  timestamp: string
  status: 'success' | 'warning' | 'failed'
  details: string
}

const mockAuditLog: AuditEntry[] = [
  {
    id: '1',
    action: 'Data Encryption',
    user: 'Dr. Smith',
    timestamp: '2024-01-15 14:32',
    status: 'success',
    details: 'Patient record P001 encrypted with FHE-BFV',
  },
  {
    id: '2',
    action: 'Query Executed',
    user: 'Analyst Team',
    timestamp: '2024-01-15 13:48',
    status: 'success',
    details: 'Verified query on encrypted dataset completed',
  },
  {
    id: '3',
    action: 'Access Request',
    user: 'Dr. Johnson',
    timestamp: '2024-01-15 12:15',
    status: 'warning',
    details: 'Manual approval required for data access',
  },
  {
    id: '4',
    action: 'Decryption',
    user: 'System Admin',
    timestamp: '2024-01-15 11:22',
    status: 'success',
    details: 'Data decrypted with valid proof verification',
  },
]

export function AuditLog() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredLogs = mockAuditLog.filter(
    (log) =>
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const statusIcons = {
    success: <CheckCircle className="w-4 h-4 text-accent" />,
    warning: <AlertCircle className="w-4 h-4 text-primary" />,
    failed: <Lock className="w-4 h-4 text-destructive" />,
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Audit Log</CardTitle>
            <CardDescription>System activity and security events</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input
          placeholder="Search audit logs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-input border-border"
        />
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {filteredLogs.map((log) => (
            <div
              key={log.id}
              className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border border-border"
            >
              <div className="mt-1">{statusIcons[log.status]}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-sm text-foreground">{log.action}</p>
                  <span className="text-xs text-muted-foreground">{log.timestamp}</span>
                </div>
                <p className="text-xs text-muted-foreground">By: {log.user}</p>
                <p className="text-xs text-foreground mt-1">{log.details}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
