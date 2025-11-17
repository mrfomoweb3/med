'use client'

import { DashboardHeader } from '@/components/dashboard-header'
import { Sidebar } from '@/components/sidebar'
import { AuditLog } from '@/components/audit-log'
import { QueryBuilder } from '@/components/query-builder'
import { useState } from 'react'

export default function SecurityPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <div className="flex-1 overflow-auto p-6">
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Security & Encryption</h1>
              <p className="text-muted-foreground">FHEVM security controls and encryption verification</p>
            </div>
            <QueryBuilder />
            <AuditLog />
          </div>
        </div>
      </div>
    </div>
  )
}
