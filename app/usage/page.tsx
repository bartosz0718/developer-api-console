"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { getUsageByDateRange, aggregateUsageByDate, getEndpointStats, getKeyStats } from "@/lib/usage-data"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, AlertCircle, Zap, Clock } from "lucide-react"

const COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
]

export default function UsagePage() {
  const [timeRange, setTimeRange] = useState("7")

  const chartData = useMemo(() => {
    const data = getUsageByDateRange(Number.parseInt(timeRange))
    return aggregateUsageByDate(data)
  }, [timeRange])

  const data = getUsageByDateRange(Number.parseInt(timeRange))
  const endpointStats = useMemo(() => getEndpointStats(data), [data])
  const keyStats = useMemo(() => getKeyStats(data), [data])

  const stats = useMemo(() => {
    if (chartData.length === 0) {
      return { totalRequests: 0, totalErrors: 0, avgErrorRate: "0.00", avgLatency: 0 }
    }

    const totalRequests = chartData.reduce((sum, d) => sum + d.requests, 0)
    const totalErrors = chartData.reduce((sum, d) => sum + Number.parseInt(d.errors), 0)
    const avgLatency = Math.round(data.reduce((sum, d) => sum + d.latency, 0) / data.length)

    return {
      totalRequests,
      totalErrors,
      avgErrorRate: ((totalErrors / totalRequests) * 100).toFixed(2),
      avgLatency,
    }
  }, [chartData, data])

  const errorDistribution = [
    { name: "Success", value: stats.totalRequests - stats.totalErrors },
    { name: "Errors", value: stats.totalErrors },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Usage Analytics</h1>
          <p className="text-muted-foreground">Monitor your API usage, performance, and errors in detail.</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7">Last 7 days</SelectItem>
            <SelectItem value="14">Last 14 days</SelectItem>
            <SelectItem value="30">Last 30 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Zap size={16} />
              Total Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{stats.totalRequests.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">API calls</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <AlertCircle size={16} />
              Total Errors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{stats.totalErrors.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">{stats.avgErrorRate}% error rate</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock size={16} />
              Avg Latency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{stats.avgLatency}ms</div>
            <p className="text-xs text-muted-foreground mt-1">Response time</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp size={16} />
              Success Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">
              {(100 - Number.parseFloat(stats.avgErrorRate)).toFixed(2)}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">Successful calls</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="endpoints">Endpoints</TabsTrigger>
          <TabsTrigger value="keys">API Keys</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card className="bg-card border-border lg:col-span-2">
              <CardHeader>
                <CardTitle>Request Volume</CardTitle>
              </CardHeader>
              <CardContent>
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis dataKey="date" tick={{ fill: "var(--color-muted-foreground)" }} />
                      <YAxis tick={{ fill: "var(--color-muted-foreground)" }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "var(--color-card)",
                          border: "1px solid var(--color-border)",
                        }}
                        labelStyle={{ color: "var(--color-foreground)" }}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="requests"
                        stroke="var(--color-primary)"
                        strokeWidth={2}
                        name="Requests"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                    No data available
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Success vs Errors</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-center">
                {chartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={errorDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {errorDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "var(--color-card)",
                          border: "1px solid var(--color-border)",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                    No data available
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Request vs Error Trends</CardTitle>
            </CardHeader>
            <CardContent>
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="date" tick={{ fill: "var(--color-muted-foreground)" }} />
                    <YAxis tick={{ fill: "var(--color-muted-foreground)" }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--color-card)",
                        border: "1px solid var(--color-border)",
                      }}
                      labelStyle={{ color: "var(--color-foreground)" }}
                    />
                    <Legend />
                    <Bar dataKey="requests" fill="var(--color-chart-1)" name="Requests" />
                    <Bar dataKey="errors" fill="var(--color-destructive)" name="Errors" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  No data available
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="endpoints" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Top Endpoints by Usage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {endpointStats.length > 0 ? (
                  endpointStats.map((endpoint, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{endpoint.path}</p>
                        <div className="flex gap-4 text-xs text-muted-foreground mt-1">
                          <span>{endpoint.count} requests</span>
                          <span>{endpoint.errors} errors</span>
                          <span>{endpoint.errorRate}% error rate</span>
                        </div>
                      </div>
                      <Badge
                        variant={Number.parseFloat(endpoint.errorRate) > 5 ? "destructive" : "outline"}
                        className="ml-2"
                      >
                        #{idx + 1}
                      </Badge>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-6">No endpoint data available</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="keys" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>API Key Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {keyStats.length > 0 ? (
                  keyStats.map((key) => (
                    <div key={key.keyId} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{key.keyId}</p>
                        <div className="flex gap-4 text-xs text-muted-foreground mt-1">
                          <span>{key.requests} requests</span>
                          <span>{key.avgLatency}ms avg latency</span>
                          <span>{key.errorRate}% error rate</span>
                          <span>Last used: {key.lastUsed}</span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-6">No key performance data available</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
