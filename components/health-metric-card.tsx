'use client'

interface HealthMetricCardProps {
  label: string
  value: string
  status: 'normal' | 'warning' | 'critical'
}

export function HealthMetricCard({ label, value, status }: HealthMetricCardProps) {
  const statusStyles = {
    normal: 'border-l-4 border-l-accent bg-accent/5',
    warning: 'border-l-4 border-l-primary bg-primary/5',
    critical: 'border-l-4 border-l-destructive bg-destructive/5',
  }

  return (
    <div className={`p-4 rounded-lg ${statusStyles[status]}`}>
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className="text-lg font-semibold text-foreground">{value}</p>
    </div>
  )
}
