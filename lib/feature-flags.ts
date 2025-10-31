export interface FeatureFlag {
  id: string
  name: string
  enabled: boolean
  description: string
  category: "experimental" | "beta" | "deprecated"
  rolloutPercentage: number
  rolloutStartDate?: string
  rolloutEndDate?: string
  lastModified: string
  enabledUsers: string[]
}

const FLAGS_KEY = "zama_feature_flags"

const DEFAULT_FLAGS: FeatureFlag[] = [
  {
    id: "dark-mode-enhanced",
    name: "Enhanced Dark Mode",
    enabled: false,
    description: "Enable enhanced dark mode with dynamic backgrounds and transitions",
    category: "experimental",
    rolloutPercentage: 0,
    lastModified: new Date().toISOString(),
    enabledUsers: [],
  },
  {
    id: "beta-analytics",
    name: "Beta Analytics Dashboard",
    enabled: false,
    description: "Enable experimental analytics features including real-time charts",
    category: "beta",
    rolloutPercentage: 0,
    lastModified: new Date().toISOString(),
    enabledUsers: [],
  },
  {
    id: "advanced-filtering",
    name: "Advanced API Key Filtering",
    enabled: false,
    description: "Add advanced filtering options to the API Keys management page",
    category: "experimental",
    rolloutPercentage: 0,
    lastModified: new Date().toISOString(),
    enabledUsers: [],
  },
  {
    id: "webhooks",
    name: "Webhooks Integration",
    enabled: false,
    description: "Enable webhooks for API events (experimental feature)",
    category: "experimental",
    rolloutPercentage: 0,
    rolloutStartDate: "2024-02-01",
    lastModified: new Date().toISOString(),
    enabledUsers: [],
  },
  {
    id: "audit-logs",
    name: "Audit Logs",
    enabled: true,
    description: "Track and view audit logs of all API key operations",
    category: "beta",
    rolloutPercentage: 100,
    lastModified: new Date().toISOString(),
    enabledUsers: [],
  },
]

export const getFeatureFlags = (): FeatureFlag[] => {
  if (typeof window === "undefined") return DEFAULT_FLAGS

  const stored = localStorage.getItem(FLAGS_KEY)
  return stored ? JSON.parse(stored) : DEFAULT_FLAGS
}

export const saveFeatureFlags = (flags: FeatureFlag[]) => {
  if (typeof window === "undefined") return
  localStorage.setItem(FLAGS_KEY, JSON.stringify(flags))
}

export const toggleFlag = (flagId: string): void => {
  const flags = getFeatureFlags()
  const flag = flags.find((f) => f.id === flagId)
  if (flag) {
    flag.enabled = !flag.enabled
    flag.lastModified = new Date().toISOString()
    saveFeatureFlags(flags)
  }
}

export const updateFlag = (flagId: string, updates: Partial<FeatureFlag>): void => {
  const flags = getFeatureFlags()
  const flag = flags.find((f) => f.id === flagId)
  if (flag) {
    Object.assign(flag, updates, { lastModified: new Date().toISOString() })
    saveFeatureFlags(flags)
  }
}

export const isFeatureEnabled = (flagId: string): boolean => {
  const flags = getFeatureFlags()
  return flags.find((f) => f.id === flagId)?.enabled ?? false
}

export const isFlagInRollout = (flagId: string): boolean => {
  const flags = getFeatureFlags()
  const flag = flags.find((f) => f.id === flagId)
  if (!flag) return false

  const now = new Date()
  if (flag.rolloutStartDate && new Date(flag.rolloutStartDate) > now) return false
  if (flag.rolloutEndDate && new Date(flag.rolloutEndDate) < now) return false

  return flag.rolloutPercentage > 0 && flag.rolloutPercentage < 100
}

export const getFlagsByCategory = (category: string): FeatureFlag[] => {
  const flags = getFeatureFlags()
  return flags.filter((f) => f.category === category)
}

export const addUserToFlag = (flagId: string, userId: string): void => {
  const flags = getFeatureFlags()
  const flag = flags.find((f) => f.id === flagId)
  if (flag && !flag.enabledUsers.includes(userId)) {
    flag.enabledUsers.push(userId)
    flag.lastModified = new Date().toISOString()
    saveFeatureFlags(flags)
  }
}

export const removeUserFromFlag = (flagId: string, userId: string): void => {
  const flags = getFeatureFlags()
  const flag = flags.find((f) => f.id === flagId)
  if (flag) {
    flag.enabledUsers = flag.enabledUsers.filter((u) => u !== userId)
    flag.lastModified = new Date().toISOString()
    saveFeatureFlags(flags)
  }
}
