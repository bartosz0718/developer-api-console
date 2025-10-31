"use client"

import { useRouter } from "next/navigation"
import { LoginPage } from "@/components/pages/login-page"

export default function SignInPage() {
  const router = useRouter()

  return (
    <LoginPage
      onLoginSuccess={() => {
        router.replace("/dashboard")
      }}
    />
  )
}


