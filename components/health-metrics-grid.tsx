'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { HealthMetricCard } from '@/components/health-metric-card'

export function HealthMetricsGrid() {
  const metrics = [
    {
      category: 'Vital Signs',
      items: [
        { label: 'Avg Heart Rate', value: '72 bpm', status: 'normal' },
        { label: 'Avg BP', value: '120/80', status: 'normal' },
      ],
    },
    {
      category: 'Labs',
      items: [
        { label: 'Glucose', value: '95 mg/dL', status: 'normal' },
        { label: 'Cholesterol', value: '190 mg/dL', status: 'normal' },
      ],
    },
    {
      category: 'Conditions',
      items: [
        { label: 'Hypertension', value: '12%', status: 'warning' },
        { label: 'Diabetes', value: '8%', status: 'normal' },
      ],
    },
  ]

  return (
    <div className="space-y-6">
      {metrics.map((metric) => (
        <Card key={metric.category} className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base">{metric.category}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {metric.items.map((item) => (
                <HealthMetricCard
                  key={item.label}
                  label={item.label}
                  value={item.value}
                  status={item.status as 'normal' | 'warning' | 'critical'}
                />
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
