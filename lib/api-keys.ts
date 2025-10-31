export interface ApiKey {
  id: string
  name: string
  key: string
  masked: string
  createdAt: string
  lastUsed: string | null
  expiresAt: string | null
  status: "active" | "revoked"
  scopes: string[]
  requests: number
  lastIpAddress: string | null
}

const API_KEYS_STORAGE_KEY = "zama_api_keys"

const maskKey = (key: string): string => {
  const visible = key.slice(-4)
  return `sk_live_****${visible}`
}

export const generateApiKey = (name: string, scopes: string[] = ["read"], expiresAt?: string): ApiKey => {
  const key = `sk_live_${Date.now()}_${Math.random().toString(36).substr(2, 20)}`

  return {
    id: Math.random().toString(36).substr(2, 9),
    name,
    key,
    masked: maskKey(key),
    createdAt: new Date().toISOString(),
    lastUsed: null,
    expiresAt: expiresAt || null,
    status: "active",
    scopes,
    requests: 0,
    lastIpAddress: null,
  }
}

export const getApiKeys = (): ApiKey[] => {
  if (typeof window === "undefined") return []
  const keys = localStorage.getItem(API_KEYS_STORAGE_KEY)
  return keys ? JSON.parse(keys) : []
}

export const saveApiKeys = (keys: ApiKey[]) => {
  if (typeof window === "undefined") return
  localStorage.setItem(API_KEYS_STORAGE_KEY, JSON.stringify(keys))
}

export const createApiKey = (name: string, scopes: string[] = ["read"], expiresAt?: string): ApiKey => {
  const newKey = generateApiKey(name, scopes, expiresAt)
  const keys = getApiKeys()
  keys.push(newKey)
  saveApiKeys(keys)
  return newKey
}

export const revokeApiKey = (id: string): void => {
  const keys = getApiKeys()
  const key = keys.find((k) => k.id === id)
  if (key) {
    key.status = "revoked"
    saveApiKeys(keys)
  }
}

export const regenerateApiKey = (id: string): ApiKey | null => {
  const keys = getApiKeys()
  const keyIndex = keys.findIndex((k) => k.id === id)

  if (keyIndex === -1) return null

  const oldKey = keys[keyIndex]
  const newKey = generateApiKey(oldKey.name, oldKey.scopes, oldKey.expiresAt || undefined)
  newKey.createdAt = oldKey.createdAt
  keys[keyIndex] = newKey
  saveApiKeys(keys)

  return newKey
}

export const trackKeyUsage = (id: string, ipAddress?: string): void => {
  const keys = getApiKeys()
  const key = keys.find((k) => k.id === id)
  if (key) {
    key.requests += 1
    key.lastUsed = new Date().toISOString()
    if (ipAddress) {
      key.lastIpAddress = ipAddress
    }
    saveApiKeys(keys)
  }
}

export const getTotalRequests = (): number => {
  return getApiKeys().reduce((sum, key) => sum + key.requests, 0)
}

export const isKeyExpired = (key: ApiKey): boolean => {
  if (!key.expiresAt) return false
  return new Date(key.expiresAt) < new Date()
}
