"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getFeatureFlags, toggleFlag, updateFlag, type FeatureFlag } from "@/lib/feature-flags"
import { getUser } from "@/lib/auth"
import type { User } from "@/lib/auth"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Info, CheckCircle2 } from "lucide-react"

export default function SettingsPage() {
  const [flags, setFlags] = useState<FeatureFlag[]>([])
  const [user, setUser] = useState<User | null>(null)
  const [expandedFlag, setExpandedFlag] = useState<string | null>(null)

  useEffect(() => {
    setFlags(getFeatureFlags())
    setUser(getUser())
  }, [])

  const handleToggle = (flagId: string) => {
    toggleFlag(flagId)
    setFlags(getFeatureFlags())
  }

  const handleRolloutUpdate = (flagId: string, percentage: number) => {
    updateFlag(flagId, { rolloutPercentage: Math.min(100, Math.max(0, percentage)) })
    setFlags(getFeatureFlags())
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "experimental":
        return "bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-900"
      case "beta":
        return "bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-900"
      case "deprecated":
        return "bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-900"
      default:
        return "bg-gray-50 dark:bg-gray-950/30 text-gray-700 dark:text-gray-400"
    }
  }

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "experimental":
        return "Experimental"
      case "beta":
        return "Beta"
      case "deprecated":
        return "Deprecated"
      default:
        return category
    }
  }

  const experimentalFlags = flags.filter((f) => f.category === "experimental")
  const betaFlags = flags.filter((f) => f.category === "beta")
  const deprecatedFlags = flags.filter((f) => f.category === "deprecated")

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Settings & Preferences</h1>
        <p className="text-muted-foreground">Manage your account, feature flags, and experimental features.</p>
      </div>

      <Tabs defaultValue="account" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="features">Feature Flags</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>

        <TabsContent value="account" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
              <CardDescription>Your account details and profile</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground text-xs font-semibold">Name</Label>
                  <p className="text-foreground font-medium mt-1">{user?.name || "User"}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs font-semibold">Email</Label>
                  <p className="text-foreground font-medium mt-1">{user?.email || "email@example.com"}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs font-semibold">Account ID</Label>
                  <p className="text-foreground font-medium mt-1 font-mono text-sm">{user?.id || "N/A"}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs font-semibold">Member Since</Label>
                  <p className="text-foreground font-medium mt-1">January 1, 2024</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Connected Integrations</CardTitle>
              <CardDescription>Services connected to your account</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <span className="font-medium text-foreground">Analytics Dashboard</span>
                </div>
                <Badge>Connected</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <span className="font-medium text-foreground">API Monitoring</span>
                </div>
                <Badge>Connected</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="features" className="space-y-4">
          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg p-4 flex gap-3">
            <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-blue-900 dark:text-blue-100">Experimental Features</p>
              <p className="text-blue-800 dark:text-blue-200 text-xs mt-1">
                These features are in development and may change or be removed without notice.
              </p>
            </div>
          </div>

          {experimentalFlags.length > 0 && (
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Badge className="bg-purple-50 dark:bg-purple-950/30 text-purple-700 dark:text-purple-400 border-0">
                    Experimental
                  </Badge>
                  Early Access Features
                </CardTitle>
                <CardDescription>Try new features before they are released</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {experimentalFlags.map((flag) => (
                  <div
                    key={flag.id}
                    className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-foreground">{flag.name}</h4>
                          <Badge variant="secondary" className="text-xs">
                            Experimental
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{flag.description}</p>

                        {flag.rolloutPercentage > 0 && flag.rolloutPercentage < 100 && (
                          <div className="flex items-center gap-2 mb-3">
                            <div className="text-xs text-muted-foreground">Rollout Progress:</div>
                            <div className="flex-1 max-w-xs bg-muted rounded-full h-2">
                              <div
                                className="bg-primary h-2 rounded-full transition-all"
                                style={{ width: `${flag.rolloutPercentage}%` }}
                              ></div>
                            </div>
                            <div className="text-xs font-medium text-muted-foreground">{flag.rolloutPercentage}%</div>
                          </div>
                        )}

                        <div className="text-xs text-muted-foreground">
                          Last modified: {new Date(flag.lastModified).toLocaleDateString()}
                        </div>
                      </div>
                      <Switch checked={flag.enabled} onCheckedChange={() => handleToggle(flag.id)} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {betaFlags.length > 0 && (
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Badge className="bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border-0">
                    Beta
                  </Badge>
                  Beta Features
                </CardTitle>
                <CardDescription>Stable features in testing phase</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {betaFlags.map((flag) => (
                  <div
                    key={flag.id}
                    className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-foreground">{flag.name}</h4>
                          <Badge
                            variant="secondary"
                            className="text-xs bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400"
                          >
                            Beta
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{flag.description}</p>
                        <div className="text-xs text-muted-foreground">
                          Last modified: {new Date(flag.lastModified).toLocaleDateString()}
                        </div>
                      </div>
                      <Switch checked={flag.enabled} onCheckedChange={() => handleToggle(flag.id)} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="preferences" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Control how you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Email Notifications</p>
                  <p className="text-xs text-muted-foreground">Receive updates about your API usage</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Error Alerts</p>
                  <p className="text-xs text-muted-foreground">Alert me when error rate exceeds threshold</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Rate Limit Warnings</p>
                  <p className="text-xs text-muted-foreground">Notify when approaching rate limits</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Display Preferences</CardTitle>
              <CardDescription>Customize your dashboard appearance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Compact Mode</p>
                  <p className="text-xs text-muted-foreground">Show more information in less space</p>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Animations</p>
                  <p className="text-xs text-muted-foreground">Enable UI animations and transitions</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
