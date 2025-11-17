'use client'

import { DashboardHeader } from '@/components/dashboard-header'
import { Sidebar } from '@/components/sidebar'
import { DataGeneratorPanel } from '@/components/data-generator-panel'
import { ConfigurationPanel } from '@/components/configuration-panel'
import { useState } from 'react'

export default function AdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <div className="flex-1 overflow-auto p-6">
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Administration</h1>
              <p className="text-muted-foreground">System configuration and data management</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <DataGeneratorPanel />
              <ConfigurationPanel />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
