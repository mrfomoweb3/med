'use client'

import { CheckCircle, AlertCircle, Clock } from 'lucide-react'

interface StatusIndicatorProps {
  status: 'healthy' | 'warning' | 'processing'
  label: string
  value?: string | number
}

export function StatusIndicator({ status, label, value }: StatusIndicatorProps) {
  const statusConfig = {
    healthy: {
      icon: CheckCircle,
      color: 'text-accent',
      bg: 'bg-accent/10',
    },
    warning: {
      icon: AlertCircle,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    processing: {
      icon: Clock,
      color: 'text-secondary',
      bg: 'bg-secondary/10',
    },
  }

  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${config.bg}`}>
      <Icon className={`w-4 h-4 ${config.color}`} />
      <div className="flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        {value && <p className="text-sm font-semibold text-foreground">{value}</p>}
      </div>
    </div>
  )
}
