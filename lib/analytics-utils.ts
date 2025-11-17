export interface AnalyticsMetrics {
  totalQueries: number
  successRate: number
  averageLatency: number
  peakThroughput: number
}

export function calculateAnalyticsMetrics(data: any[]): AnalyticsMetrics {
  const totalQueries = data.length
  const successCount = data.filter((d) => d.status === 'success').length
  const successRate = (successCount / totalQueries) * 100

  const latencies = data.map((d) => d.latency || 0)
  const averageLatency = latencies.length > 0 ? latencies.reduce((a, b) => a + b) / latencies.length : 0

  const throughputs = data.map((d) => d.throughput || 0)
  const peakThroughput = throughputs.length > 0 ? Math.max(...throughputs) : 0

  return {
    totalQueries,
    successRate,
    averageLatency,
    peakThroughput,
  }
}

export function generateAnalyticsReport(metrics: AnalyticsMetrics) {
  return {
    timestamp: new Date().toISOString(),
    metrics,
    status: metrics.successRate > 99 ? 'healthy' : 'warning',
    recommendations: [
      metrics.averageLatency > 200 ? 'Consider optimizing query execution' : null,
      metrics.successRate < 99.5 ? 'Review failed query logs' : null,
    ].filter(Boolean),
  }
}

export function aggregateDataByTimeInterval(
  data: any[],
  interval: 'hour' | 'day' | 'week'
): Record<string, any[]> {
  return data.reduce(
    (acc, item) => {
      const date = new Date(item.timestamp)
      let key = ''

      if (interval === 'hour') {
        key = `${date.toISOString().slice(0, 13)}:00`
      } else if (interval === 'day') {
        key = date.toISOString().slice(0, 10)
      } else if (interval === 'week') {
        const weekNumber = Math.ceil((date.getDate() + new Date(date.getFullYear(), date.getMonth(), 1).getDay()) / 7)
        key = `Week ${weekNumber}`
      }

      if (!acc[key]) acc[key] = []
      acc[key].push(item)
      return acc
    },
    {} as Record<string, any[]>
  )
}
