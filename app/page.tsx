"use client"

import { useState, useEffect } from "react"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import { FinanceProvider } from "@/lib/finance-context"
import { LoginForm, RegisterForm } from "@/components/auth/login-form"
import { Dashboard } from "@/components/dashboard/dashboard"
import { Loader2 } from "lucide-react"

function AppContent() {
  const { user, isLoading } = useAuth()
  const [isLogin, setIsLogin] = useState(true)

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
          <p className="mt-4 text-muted-foreground">Се вчитува...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return isLogin ? (
      <LoginForm onToggleMode={() => setIsLogin(false)} />
    ) : (
      <RegisterForm onToggleMode={() => setIsLogin(true)} />
    )
  }

  return (
    <FinanceProvider>
      <Dashboard />
    </FinanceProvider>
  )
}

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
