'use client'

import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Area, AreaChart } from 'recharts'

const patientTrendData = [
  { month: 'Jan', value: 4000, encrypted: 3800 },
  { month: 'Feb', value: 3000, encrypted: 2900 },
  { month: 'Mar', value: 2000, encrypted: 1950 },
  { month: 'Apr', value: 2780, encrypted: 2700 },
  { month: 'May', value: 1890, encrypted: 1850 },
  { month: 'Jun', value: 2390, encrypted: 2350 },
  { month: 'Jul', value: 3490, encrypted: 3400 },
  { month: 'Aug', value: 4200, encrypted: 4150 },
]

export function AnalyticsChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={patientTrendData}>
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-accent)" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="var(--color-accent)" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis stroke="var(--color-muted-foreground)" />
        <YAxis stroke="var(--color-muted-foreground)" />
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--color-card)',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
          }}
          labelStyle={{ color: 'var(--color-foreground)' }}
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke="var(--color-accent)"
          fillOpacity={1}
          fill="url(#colorValue)"
          name="Total Patients"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function EncryptionStatsChart() {
  const encryptionData = [
    { name: 'AES-256', value: 45 },
    { name: 'FHE-BFV', value: 35 },
    { name: 'FHE-CKKS', value: 20 },
  ]

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={encryptionData}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis stroke="var(--color-muted-foreground)" />
        <YAxis stroke="var(--color-muted-foreground)" />
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--color-card)',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
          }}
          labelStyle={{ color: 'var(--color-foreground)' }}
        />
        <Bar dataKey="value" fill="var(--color-primary)" name="Encryption Type (%)" />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function PerformanceChart() {
  const performanceData = [
    { time: '00:00', latency: 120, throughput: 2100 },
    { time: '04:00', latency: 145, throughput: 1900 },
    { time: '08:00', latency: 180, throughput: 2400 },
    { time: '12:00', latency: 240, throughput: 2800 },
    { time: '16:00', latency: 210, throughput: 2600 },
    { time: '20:00', latency: 160, throughput: 2200 },
    { time: '24:00', latency: 130, throughput: 2000 },
  ]

  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={performanceData}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis stroke="var(--color-muted-foreground)" />
        <YAxis stroke="var(--color-muted-foreground)" />
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--color-card)',
            border: '1px solid var(--color-border)',
            borderRadius: '8px',
          }}
          labelStyle={{ color: 'var(--color-foreground)' }}
        />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="latency" 
          stroke="var(--color-secondary)" 
          name="Latency (ms)"
          yAxisId="left"
        />
        <Bar 
          dataKey="throughput" 
          fill="var(--color-accent)" 
          name="Throughput (ops/s)"
          yAxisId="right"
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
