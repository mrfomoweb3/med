'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MetricCard } from '@/components/metric-card'
import { AnalyticsChart } from '@/components/analytics-chart'

export function AnalyticsGrid() {
  return (
    <div className="p-6 space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Patients" value="12,547" change="+2.5%" trend="up" />
        <MetricCard title="Encrypted Records" value="98,234" change="+5.2%" trend="up" />
        <MetricCard title="Data Integrity" value="99.98%" change="+0.1%" trend="up" />
        <MetricCard title="Query Latency" value="245ms" change="-12%" trend="down" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 bg-card border-border">
          <CardHeader>
            <CardTitle>Patient Data Trends</CardTitle>
            <CardDescription>Monthly encrypted analytics</CardDescription>
          </CardHeader>
          <CardContent>
            <AnalyticsChart />
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Encryption Status</CardTitle>
            <CardDescription>Current FHEVM status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Active Keys</span>
                  <span className="text-sm font-semibold text-foreground">2,847</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-accent h-2 rounded-full" style={{ width: '87%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Verified Queries</span>
                  <span className="text-sm font-semibold text-foreground">15,234</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '94%' }} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Metrics */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>System Performance</CardTitle>
          <CardDescription>Real-time analytics metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Throughput</p>
              <p className="text-lg font-semibold text-foreground">2.5K ops/s</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Success Rate</p>
              <p className="text-lg font-semibold text-foreground">99.94%</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Avg Response</p>
              <p className="text-lg font-semibold text-foreground">124ms</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-xs text-muted-foreground mb-1">Data Privacy</p>
              <p className="text-lg font-semibold text-accent">Protected</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
