"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { getApiKeys, createApiKey, revokeApiKey, regenerateApiKey, isKeyExpired, type ApiKey } from "@/lib/api-keys"
import { Copy, RotateCcw, Trash2, CheckCircle2, AlertCircle, Eye, EyeOff, Clock } from "lucide-react"

const AVAILABLE_SCOPES = [
  { id: "read", label: "Read", description: "Read-only access to resources" },
  { id: "write", label: "Write", description: "Create and modify resources" },
  { id: "admin", label: "Admin", description: "Full administrative access" },
  { id: "analytics", label: "Analytics", description: "Access to analytics data" },
]

export default function ApiKeysPage() {
  const [keys, setKeys] = useState<ApiKey[]>([])
  const [keyName, setKeyName] = useState("")
  const [selectedScopes, setSelectedScopes] = useState<string[]>(["read"])
  const [isOpen, setIsOpen] = useState(false)
  const [showNewKey, setShowNewKey] = useState<ApiKey | null>(null)
  const [revokeId, setRevokeId] = useState<string | null>(null)
  const [copySuccess, setCopySuccess] = useState<string | null>(null)
  const [showKey, setShowKey] = useState<string | null>(null)
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "revoked">("all")

  useEffect(() => {
    setKeys(getApiKeys())
  }, [])

  const handleCreateKey = (e: React.FormEvent) => {
    e.preventDefault()
    if (keyName.trim() && selectedScopes.length > 0) {
      const newKey = createApiKey(keyName, selectedScopes)
      setKeys(getApiKeys())
      setShowNewKey(newKey)
      setKeyName("")
      setSelectedScopes(["read"])
    }
  }

  const handleRevoke = () => {
    if (revokeId) {
      revokeApiKey(revokeId)
      setKeys(getApiKeys())
      setRevokeId(null)
    }
  }

  const handleRegenerate = (id: string) => {
    const regenerated = regenerateApiKey(id)
    if (regenerated) {
      setKeys(getApiKeys())
      setShowNewKey(regenerated)
    }
  }

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopySuccess(id)
    setTimeout(() => setCopySuccess(null), 2000)
  }

  const toggleScope = (scope: string) => {
    setSelectedScopes((prev) => (prev.includes(scope) ? prev.filter((s) => s !== scope) : [...prev, scope]))
  }

  const filteredKeys = keys.filter((key) => {
    if (filterStatus === "all") return true
    return key.status === filterStatus
  })

  const activeKeys = keys.filter((k) => k.status === "active").length
  const totalRequests = keys.reduce((sum, key) => sum + key.requests, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">API Keys</h1>
          <p className="text-muted-foreground">Manage your API keys, permissions, and access credentials.</p>
        </div>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button>Create New Key</Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New API Key</DialogTitle>
              <DialogDescription>
                Give your API key a descriptive name and select the permissions it should have.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleCreateKey} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="key-name">Key Name</Label>
                <Input
                  id="key-name"
                  placeholder="e.g., Production API, Testing, Mobile App"
                  value={keyName}
                  onChange={(e) => setKeyName(e.target.value)}
                  autoFocus
                />
              </div>

              <div className="space-y-3">
                <Label>Permissions</Label>
                <div className="space-y-2">
                  {AVAILABLE_SCOPES.map((scope) => (
                    <div key={scope.id} className="flex items-start gap-3">
                      <Checkbox
                        id={scope.id}
                        checked={selectedScopes.includes(scope.id)}
                        onCheckedChange={() => toggleScope(scope.id)}
                      />
                      <div className="flex-1 min-w-0">
                        <Label htmlFor={scope.id} className="text-sm font-medium cursor-pointer">
                          {scope.label}
                        </Label>
                        <p className="text-xs text-muted-foreground">{scope.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={!keyName.trim() || selectedScopes.length === 0}>
                Create Key
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-foreground">{activeKeys}</div>
            <p className="text-sm text-muted-foreground mt-1">Active Keys</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-foreground">{totalRequests}</div>
            <p className="text-sm text-muted-foreground mt-1">Total Requests</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-foreground">{keys.length}</div>
            <p className="text-sm text-muted-foreground mt-1">Total Keys</p>
          </CardContent>
        </Card>
      </div>

      {showNewKey && (
        <Card className="bg-green-50 border-green-200 dark:bg-green-950/30 dark:border-green-900">
          <CardHeader>
            <CardTitle className="text-green-900 dark:text-green-100 flex items-center gap-2">
              <CheckCircle2 size={20} />
              API Key Created
            </CardTitle>
            <CardDescription className="text-green-800 dark:text-green-200">
              Save your API key now. You won't be able to see it again.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-background p-4 rounded-lg font-mono text-sm break-all text-foreground">
              {showNewKey.key}
            </div>
            <Button onClick={() => copyToClipboard(showNewKey.key, "new")} className="w-full" variant="outline">
              <Copy size={16} className="mr-2" />
              Copy to Clipboard
            </Button>
            <Button onClick={() => setShowNewKey(null)} variant="ghost" className="w-full">
              Close
            </Button>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="all" value={filterStatus} onValueChange={(v) => setFilterStatus(v as any)}>
        <TabsList>
          <TabsTrigger value="all">All Keys</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="revoked">Revoked</TabsTrigger>
        </TabsList>

        <TabsContent value={filterStatus} className="space-y-3 mt-4">
          {filteredKeys.length === 0 ? (
            <Card className="bg-card border-border">
              <CardContent className="py-12 text-center">
                <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="text-muted-foreground mb-4">
                  {filterStatus === "all" ? "No API keys yet" : `No ${filterStatus} keys`}
                </p>
                {filterStatus === "all" && (
                  <Button variant="outline" onClick={() => setIsOpen(true)}>
                    Create Your First Key
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            filteredKeys.map((key) => (
              <Card key={key.id} className={`bg-card border-border ${key.status === "revoked" ? "opacity-60" : ""}`}>
                <CardContent className="py-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-foreground truncate">{key.name}</h3>
                          <div className="flex gap-1">
                            {key.status === "revoked" && <Badge variant="secondary">Revoked</Badge>}
                            {key.status === "active" && isKeyExpired(key) && (
                              <Badge variant="destructive">Expired</Badge>
                            )}
                            {key.status === "active" && !isKeyExpired(key) && (
                              <Badge
                                variant="outline"
                                className="bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-900"
                              >
                                Active
                              </Badge>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1 mb-2">
                          {key.scopes.map((scope) => (
                            <Badge key={scope} variant="secondary" className="text-xs">
                              {scope}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 bg-muted px-3 py-2 rounded font-mono text-sm text-foreground mb-2">
                          <button
                            onClick={() => setShowKey(showKey === key.id ? null : key.id)}
                            className="hover:opacity-70 transition-opacity"
                            title="Toggle visibility"
                          >
                            {showKey === key.id ? <Eye size={16} /> : <EyeOff size={16} />}
                          </button>
                          <span className="flex-1 truncate">{showKey === key.id ? key.key : key.masked}</span>
                          {key.status === "active" && (
                            <button
                              onClick={() => copyToClipboard(key.key, key.id)}
                              className="hover:opacity-70 transition-opacity"
                              title="Copy full key"
                            >
                              {copySuccess === key.id ? (
                                <CheckCircle2 size={16} className="text-green-600" />
                              ) : (
                                <Copy size={16} className="text-muted-foreground" />
                              )}
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                          <div>
                            <p className="font-medium">Created</p>
                            <p>{new Date(key.createdAt).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <p className="font-medium">Requests</p>
                            <p>{key.requests}</p>
                          </div>
                          {key.lastUsed ? (
                            <div>
                              <p className="font-medium">Last Used</p>
                              <p>{new Date(key.lastUsed).toLocaleDateString()}</p>
                            </div>
                          ) : (
                            <div>
                              <p className="font-medium">Last Used</p>
                              <p>Never</p>
                            </div>
                          )}
                        </div>

                        {key.expiresAt && (
                          <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock size={14} />
                            <span>Expires {new Date(key.expiresAt).toLocaleDateString()}</span>
                          </div>
                        )}
                      </div>

                      {key.status === "active" && (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleRegenerate(key.id)}
                            title="Regenerate key"
                          >
                            <RotateCcw size={16} />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => setRevokeId(key.id)}
                            title="Revoke key"
                          >
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>

      <AlertDialog open={!!revokeId} onOpenChange={(open) => !open && setRevokeId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Revoke API Key</AlertDialogTitle>
            <AlertDialogDescription>
              This will immediately revoke the API key. Any applications using this key will stop working.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-3">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleRevoke}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Revoke
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
