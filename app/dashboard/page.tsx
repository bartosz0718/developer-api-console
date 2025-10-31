"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Stat } from "@/components/stat-card"
import { getApiKeys } from "@/lib/api-keys"
import { getUsageData } from "@/lib/usage-data"
import { Activity, Key, TrendingUp, AlertCircle } from "lucide-react"

export default function DashboardPage() {
  const apiKeys = getApiKeys()
  const usageData = getUsageData()

  const activeKeys = apiKeys.filter((k) => k.status === "active").length
  const totalRequests = usageData.reduce((sum, record) => sum + record.requests, 0)
  const totalErrors = usageData.reduce((sum, record) => sum + record.errorCount, 0)
  const avgErrorRate = ((totalErrors / totalRequests) * 100).toFixed(2)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Overview</h1>
        <p className="text-muted-foreground">Welcome back! Here's your API usage at a glance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat title="Active API Keys" value={activeKeys} icon={Key} trend="+0%" />
        <Stat title="Total Requests" value={totalRequests.toLocaleString()} icon={Activity} trend="+12%" />
        <Stat title="Error Rate" value={`${avgErrorRate}%`} icon={AlertCircle} trend="-2%" />
        <Stat
          title="Success Rate"
          value={`${(100 - Number.parseFloat(avgErrorRate)).toFixed(2)}%`}
          icon={TrendingUp}
          trend="+2%"
        />
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Quick Start</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-muted border border-border/50">
              <h3 className="font-semibold text-foreground mb-2">Create API Key</h3>
              <p className="text-sm text-muted-foreground mb-3">Generate a new API key for your application.</p>
              <a href="/api-keys" className="text-primary font-medium text-sm hover:underline">
                Go to API Keys →
              </a>
            </div>
            <div className="p-4 rounded-lg bg-muted border border-border/50">
              <h3 className="font-semibold text-foreground mb-2">View Usage</h3>
              <p className="text-sm text-muted-foreground mb-3">Check your API request analytics.</p>
              <a href="/usage" className="text-primary font-medium text-sm hover:underline">
                View Usage →
              </a>
            </div>
            <div className="p-4 rounded-lg bg-muted border border-border/50">
              <h3 className="font-semibold text-foreground mb-2">Read Docs</h3>
              <p className="text-sm text-muted-foreground mb-3">Learn how to integrate our API.</p>
              <a href="/docs" className="text-primary font-medium text-sm hover:underline">
                Read Docs →
              </a>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
