"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import KidsDashboard from "@/components/dashboards/kids-dashboard"
import TeensDashboard from "@/components/dashboards/teens-dashboard"
import AdultsDashboard from "@/components/dashboards/adults-dashboard"
import { Loader2 } from "lucide-react"

export default function DashboardPage() {
  const { user, isLoading, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="text-center">
          <Loader2 className="w-10 h-10 animate-spin text-emerald-600 mx-auto mb-4" />
          <p className="text-slate-600">Cargando...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  // Render the appropriate dashboard based on user age group
  switch (user.ageGroup) {
    case "kids":
      return <KidsDashboard user={user} onLogout={handleLogout} />
    case "teens":
      return <TeensDashboard user={user} onLogout={handleLogout} />
    case "adults":
      return <AdultsDashboard user={user} onLogout={handleLogout} />
    default:
      return <AdultsDashboard user={user} onLogout={handleLogout} />
  }
}
