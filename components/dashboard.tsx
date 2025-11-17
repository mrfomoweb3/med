'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { DashboardHeader } from '@/components/dashboard-header'
import { AnalyticsGrid } from '@/components/analytics-grid'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <div className="flex-1 overflow-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="bg-card border-b border-border px-6">
              <TabsList className="bg-transparent border-b-2 border-border w-full justify-start rounded-none">
                <TabsTrigger value="overview" className="data-[state=active]:border-b-2 data-[state=active]:border-accent">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="patients" className="data-[state=active]:border-b-2 data-[state=active]:border-accent">
                  Patients
                </TabsTrigger>
                <TabsTrigger value="reports" className="data-[state=active]:border-b-2 data-[state=active]:border-accent">
                  Reports
                </TabsTrigger>
                <TabsTrigger value="security" className="data-[state=active]:border-b-2 data-[state=active]:border-accent">
                  Security
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="overview" className="m-0">
              <AnalyticsGrid />
            </TabsContent>
            
            <TabsContent value="patients" className="m-0 p-6">
              <div className="text-center py-12">
                <h3 className="text-lg font-semibold text-foreground mb-2">Patient Management</h3>
                <p className="text-muted-foreground">Patient data interface coming soon</p>
              </div>
            </TabsContent>
            
            <TabsContent value="reports" className="m-0 p-6">
              <div className="text-center py-12">
                <h3 className="text-lg font-semibold text-foreground mb-2">Reports</h3>
                <p className="text-muted-foreground">Advanced reporting tools coming soon</p>
              </div>
            </TabsContent>
            
            <TabsContent value="security" className="m-0 p-6">
              <div className="text-center py-12">
                <h3 className="text-lg font-semibold text-foreground mb-2">Security & Encryption</h3>
                <p className="text-muted-foreground">FHEVM security dashboard coming soon</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
