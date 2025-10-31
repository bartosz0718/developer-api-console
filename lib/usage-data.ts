export interface UsageRecord {
  date: string
  keyId: string
  requests: number
  successCount: number
  errorCount: number
  errorRate: number
  latency: number
  endpoints: {
    path: string
    count: number
    errors: number
  }[]
}

const generateSyntheticData = (): UsageRecord[] => {
  const data: UsageRecord[] = []
  const keys = ["key1", "key2", "key3"]
  const endpoints = ["/api/users", "/api/products", "/api/orders", "/api/analytics"]

  for (let i = 29; i >= 0; i--) {
    const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000)
    const dateStr = date.toISOString().split("T")[0]

    keys.forEach((keyId) => {
      const requests = Math.floor(Math.random() * 10000) + 1000
      const errorRate = Math.random() * 0.05
      const errorCount = Math.floor(requests * errorRate)
      const successCount = requests - errorCount
      const latency = Math.floor(Math.random() * 200) + 50

      const endpointData = endpoints.map((endpoint) => ({
        path: endpoint,
        count: Math.floor(requests / endpoints.length) + Math.floor(Math.random() * 100),
        errors: Math.floor(Math.random() * 50),
      }))

      data.push({
        date: dateStr,
        keyId,
        requests,
        successCount,
        errorCount,
        errorRate: Math.round(errorRate * 100 * 100) / 100,
        latency,
        endpoints: endpointData,
      })
    })
  }

  return data
}

export const getUsageData = (): UsageRecord[] => {
  if (typeof window === "undefined") return []

  const cached = localStorage.getItem("zama_usage_data")
  if (cached) return JSON.parse(cached)

  const data = generateSyntheticData()
  localStorage.setItem("zama_usage_data", JSON.stringify(data))
  return data
}

export const getUsageByDateRange = (days: number): UsageRecord[] => {
  const data = getUsageData()
  const cutoffDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000)

  return data.filter((record) => {
    const recordDate = new Date(record.date)
    return recordDate >= cutoffDate
  })
}

export const aggregateUsageByDate = (records: UsageRecord[]) => {
  const aggregated: Record<string, { requests: number; errors: number }> = {}

  records.forEach((record) => {
    if (!aggregated[record.date]) {
      aggregated[record.date] = { requests: 0, errors: 0 }
    }
    aggregated[record.date].requests += record.requests
    aggregated[record.date].errors += record.errorCount
  })

  return Object.entries(aggregated).map(([date, data]) => ({
    date,
    requests: data.requests,
    errors: data.errors,
    errorRate: ((data.errors / data.requests) * 100).toFixed(2),
  }))
}

export const getEndpointStats = (records: UsageRecord[]) => {
  const stats: Record<
    string,
    {
      count: number
      errors: number
      avgLatency: number
    }
  > = {}

  records.forEach((record) => {
    record.endpoints.forEach((endpoint) => {
      if (!stats[endpoint.path]) {
        stats[endpoint.path] = { count: 0, errors: 0, avgLatency: 0 }
      }
      stats[endpoint.path].count += endpoint.count
      stats[endpoint.path].errors += endpoint.errors
    })
  })

  return Object.entries(stats)
    .map(([path, data]) => ({
      path,
      ...data,
      errorRate: ((data.errors / data.count) * 100).toFixed(2),
    }))
    .sort((a, b) => b.count - a.count)
}

export const getKeyStats = (records: UsageRecord[]) => {
  const stats: Record<
    string,
    {
      requests: number
      errors: number
      latency: number
      lastUsed: string
    }
  > = {}

  records.forEach((record) => {
    if (!stats[record.keyId]) {
      stats[record.keyId] = { requests: 0, errors: 0, latency: 0, lastUsed: record.date }
    }
    stats[record.keyId].requests += record.requests
    stats[record.keyId].errors += record.errorCount
    stats[record.keyId].latency += record.latency
    stats[record.keyId].lastUsed = record.date
  })

  return Object.entries(stats).map(([keyId, data]) => ({
    keyId,
    requests: data.requests,
    errors: data.errors,
    avgLatency: Math.round(data.latency / 30),
    errorRate: ((data.errors / data.requests) * 100).toFixed(2),
    lastUsed: data.lastUsed,
  }))
}
