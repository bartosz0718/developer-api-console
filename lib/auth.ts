const TOKEN_KEY = "zama_token"
const TOKEN_EXPIRY_KEY = "zama_token_expiry"
const USER_KEY = "zama_user"

export interface User {
  id: string
  email: string
  name: string
}

export const generateToken = (): string => {
  return `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

export const setAuthToken = (user: User, expiryHours = 24) => {
  const token = generateToken()
  const expiry = new Date(Date.now() + expiryHours * 60 * 60 * 1000).toISOString()

  if (typeof window !== "undefined") {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(TOKEN_EXPIRY_KEY, expiry)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
  }

  return token
}

export const getAuthToken = (): string | null => {
  if (typeof window === "undefined") return null
  const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY)

  if (expiry && new Date(expiry) < new Date()) {
    clearAuthToken()
    return null
  }

  return localStorage.getItem(TOKEN_KEY)
}

export const getUser = (): User | null => {
  if (typeof window === "undefined") return null
  const user = localStorage.getItem(USER_KEY)
  return user ? JSON.parse(user) : null
}

export const clearAuthToken = () => {
  if (typeof window === "undefined") return
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(TOKEN_EXPIRY_KEY)
  localStorage.removeItem(USER_KEY)
}

export const isAuthenticated = (): boolean => {
  return getAuthToken() !== null
}
