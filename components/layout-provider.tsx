"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { getAuthToken } from "@/lib/auth"
import { DashboardLayout } from "./dashboard-layout"

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const token = getAuthToken()
    setIsAuthenticated(!!token)
    setIsLoading(false)
  }, [pathname])

  useEffect(() => {
    if (isLoading) return
    if (!isAuthenticated && pathname !== "/signin") {
      router.replace("/signin")
    } else if (isAuthenticated && pathname === "/signin") {
      router.replace("/dashboard")
    }
  }, [isAuthenticated, isLoading, pathname, router])

  if (pathname === "/signin") {
    return <>{children}</>
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-foreground">Redirecting to sign in...</p>
        </div>
      </div>
    )
  }

  return <DashboardLayout>{children}</DashboardLayout>
}
