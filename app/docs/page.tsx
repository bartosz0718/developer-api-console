"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Copy, Check, AlertCircle } from "lucide-react"

const CODE_EXAMPLES = [
  {
    id: "curl",
    label: "cURL",
    code: `curl -X GET https://api.zama.dev/v1/test \\
  -H "Authorization: Bearer sk_live_YOUR_API_KEY" \\
  -H "Content-Type: application/json"`,
  },
  {
    id: "javascript",
    label: "JavaScript",
    code: `const response = await fetch('https://api.zama.dev/v1/test', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer sk_live_YOUR_API_KEY',
    'Content-Type': 'application/json',
  },
});
const data = await response.json();
console.log(data);`,
  },
  {
    id: "python",
    label: "Python",
    code: `import requests

response = requests.get(
    'https://api.zama.dev/v1/test',
    headers={
        'Authorization': 'Bearer sk_live_YOUR_API_KEY',
        'Content-Type': 'application/json',
    }
)
data = response.json()
print(data)`,
  },
  {
    id: "node",
    label: "Node.js",
    code: `const axios = require('axios');

const response = await axios.get('https://api.zama.dev/v1/test', {
  headers: {
    'Authorization': 'Bearer sk_live_YOUR_API_KEY',
    'Content-Type': 'application/json',
  }
});
console.log(response.data);`,
  },
]

const API_ENDPOINTS = [
  {
    method: "GET",
    path: "/v1/test",
    description: "Test endpoint to verify your API key is working",
    response: `{
  "status": "success",
  "message": "API key is valid"
}`,
  },
  {
    method: "POST",
    path: "/v1/users",
    description: "Create a new user resource",
    response: `{
  "id": "user_123",
  "email": "user@example.com",
  "created_at": "2024-01-01T00:00:00Z"
}`,
  },
  {
    method: "GET",
    path: "/v1/users/:id",
    description: "Fetch a specific user by ID",
    response: `{
  "id": "user_123",
  "email": "user@example.com",
  "created_at": "2024-01-01T00:00:00Z"
}`,
  },
  {
    method: "PUT",
    path: "/v1/users/:id",
    description: "Update a user resource",
    response: `{
  "id": "user_123",
  "email": "updated@example.com",
  "updated_at": "2024-01-02T00:00:00Z"
}`,
  },
  {
    method: "DELETE",
    path: "/v1/users/:id",
    description: "Delete a user resource",
    response: `{
  "status": "success",
  "message": "User deleted"
}`,
  },
]

const ERROR_CODES = [
  { code: "400", title: "Bad Request", description: "Invalid request parameters or malformed request body" },
  { code: "401", title: "Unauthorized", description: "Invalid or missing API key. Check your authentication headers." },
  { code: "403", title: "Forbidden", description: "Your API key doesn't have permission for this action" },
  { code: "404", title: "Not Found", description: "The requested resource doesn't exist" },
  { code: "429", title: "Too Many Requests", description: "Rate limit exceeded. Try again after a delay." },
  { code: "500", title: "Server Error", description: "Internal server error. Contact support if this persists." },
]

const AUTH_METHODS = [
  {
    name: "Bearer Token",
    description: "Use your API key as a Bearer token in the Authorization header",
    example: `Authorization: Bearer sk_live_YOUR_API_KEY`,
  },
  {
    name: "Query Parameter",
    description: "Pass your API key as a query parameter (less secure, use only for development)",
    example: `https://api.zama.dev/v1/test?api_key=sk_live_YOUR_API_KEY`,
  },
]

export default function DocsPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const getMethodColor = (method: string) => {
    switch (method) {
      case "GET":
        return "bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400"
      case "POST":
        return "bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400"
      case "PUT":
        return "bg-yellow-50 dark:bg-yellow-950/30 text-yellow-700 dark:text-yellow-400"
      case "DELETE":
        return "bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400"
      default:
        return "bg-gray-50 dark:bg-gray-950/30 text-gray-700 dark:text-gray-400"
    }
  }

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Documentation & API Reference</h1>
        <p className="text-muted-foreground">Learn how to integrate and use the Zama API in your application.</p>
      </div>

      <Tabs defaultValue="quickstart" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="quickstart">Quickstart</TabsTrigger>
          <TabsTrigger value="authentication">Auth</TabsTrigger>
          <TabsTrigger value="reference">Reference</TabsTrigger>
          <TabsTrigger value="errors">Errors</TabsTrigger>
        </TabsList>

        <TabsContent value="quickstart" className="space-y-4">
          <Card className="bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-900">
            <CardHeader>
              <CardTitle className="text-blue-900 dark:text-blue-100">Quick Start Guide</CardTitle>
            </CardHeader>
            <CardContent className="text-blue-800 dark:text-blue-200">
              <p>Get up and running with the Zama API in 5 minutes. Follow these steps to make your first request.</p>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <div className="border-l-4 border-primary pl-4">
              <h3 className="font-semibold text-lg text-foreground mb-2">Step 1: Create an API Key</h3>
              <p className="text-muted-foreground mb-3">
                Navigate to the{" "}
                <a href="/api-keys" className="text-primary font-medium hover:underline">
                  API Keys
                </a>{" "}
                section and click "Create New Key". Give it a descriptive name and select the permissions you need.
              </p>
              <div className="bg-muted p-3 rounded text-sm text-foreground font-mono">
                Example key: sk_live_1234567890_abcdef
              </div>
            </div>

            <div className="border-l-4 border-primary pl-4">
              <h3 className="font-semibold text-lg text-foreground mb-2">Step 2: Choose Your Language</h3>
              <p className="text-muted-foreground mb-3">Select a code example below and copy it to your project.</p>

              <div className="space-y-3">
                {CODE_EXAMPLES.map((example) => (
                  <div key={example.id} className="bg-muted p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-foreground">{example.label}</p>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleCopy(example.code, example.id)}
                        className="hover:bg-background"
                      >
                        {copiedId === example.id ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                      </Button>
                    </div>
                    <pre className="bg-background p-3 rounded font-mono text-xs text-foreground overflow-x-auto">
                      {example.code}
                    </pre>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-l-4 border-primary pl-4">
              <h3 className="font-semibold text-lg text-foreground mb-2">Step 3: Handle Responses</h3>
              <p className="text-muted-foreground mb-3">
                All successful responses return JSON data with a 200 status code.
              </p>
              <div className="bg-muted p-3 rounded font-mono text-xs text-foreground overflow-x-auto">
                <pre>{`{
  "status": "success",
  "data": {...},
  "timestamp": "2024-01-01T00:00:00Z"
}`}</pre>
              </div>
            </div>

            <div className="border-l-4 border-destructive pl-4">
              <h3 className="font-semibold text-lg text-foreground mb-2">Step 4: Handle Errors</h3>
              <p className="text-muted-foreground mb-3">
                Error responses include an error code and message. See the Errors tab for details on common error codes.
              </p>
              <div className="bg-muted p-3 rounded font-mono text-xs text-foreground overflow-x-auto">
                <pre>{`{
  "error": "401",
  "message": "Invalid API key",
  "timestamp": "2024-01-01T00:00:00Z"
}`}</pre>
              </div>
            </div>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Best Practices</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-3">
                <AlertCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Keep Your API Key Secure</p>
                  <p className="text-sm text-muted-foreground">
                    Never expose your API key in client-side code or version control.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <AlertCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Use Environment Variables</p>
                  <p className="text-sm text-muted-foreground">
                    Store your API key in environment variables on your server.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <AlertCircle className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Implement Retry Logic</p>
                  <p className="text-sm text-muted-foreground">
                    Use exponential backoff for rate-limited or failed requests.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="authentication" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Authentication Methods</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {AUTH_METHODS.map((method, idx) => (
                <div key={idx}>
                  <h3 className="font-semibold text-foreground mb-2">{method.name}</h3>
                  <p className="text-muted-foreground mb-2 text-sm">{method.description}</p>
                  <div className="bg-muted p-3 rounded font-mono text-xs text-foreground">{method.example}</div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>API Key Scopes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <Badge>read</Badge>
                <div>
                  <p className="font-medium text-foreground">Read</p>
                  <p className="text-sm text-muted-foreground">Read-only access to resources</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Badge>write</Badge>
                <div>
                  <p className="font-medium text-foreground">Write</p>
                  <p className="text-sm text-muted-foreground">Create and modify resources</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Badge>admin</Badge>
                <div>
                  <p className="font-medium text-foreground">Admin</p>
                  <p className="text-sm text-muted-foreground">Full administrative access</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Badge>analytics</Badge>
                <div>
                  <p className="font-medium text-foreground">Analytics</p>
                  <p className="text-sm text-muted-foreground">Access to analytics and usage data</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reference" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>API Endpoints</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {API_ENDPOINTS.map((endpoint, idx) => (
                <div key={idx} className="border-b border-border last:border-0 pb-4 last:pb-0">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge className={`${getMethodColor(endpoint.method)} border-0 font-mono`}>{endpoint.method}</Badge>
                    <code className="text-sm font-mono text-foreground font-medium">{endpoint.path}</code>
                  </div>
                  <p className="text-muted-foreground text-sm mb-3">{endpoint.description}</p>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-1">Response:</p>
                    <div className="bg-muted p-3 rounded font-mono text-xs text-foreground overflow-x-auto">
                      <pre>{endpoint.response}</pre>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Rate Limits</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between p-3 bg-muted rounded">
                <span className="text-foreground font-medium">Requests per minute</span>
                <span className="text-foreground font-semibold">1000</span>
              </div>
              <div className="flex justify-between p-3 bg-muted rounded">
                <span className="text-foreground font-medium">Requests per hour</span>
                <span className="text-foreground font-semibold">50,000</span>
              </div>
              <p className="text-sm text-muted-foreground">
                If you exceed these limits, you'll receive a 429 Too Many Requests response. Use exponential backoff
                when retrying.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="errors" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Error Codes & Troubleshooting</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {ERROR_CODES.map((error, idx) => (
                <div key={idx} className="border-b border-border last:border-0 pb-4 last:pb-0">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant="outline" className="font-mono font-semibold">
                      {error.code}
                    </Badge>
                    <h3 className="font-semibold text-foreground">{error.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm">{error.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Need Help?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">If you're having issues or need support with the API:</p>
              <ul className="space-y-2 text-sm">
                <li>• Check that your API key is active in the API Keys section</li>
                <li>• Verify that your API key has the required permissions/scopes</li>
                <li>• Review your request headers and parameters</li>
                <li>• Check the error response for specific details</li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
