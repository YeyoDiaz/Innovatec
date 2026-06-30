"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useAuth } from "@/lib/auth-context"
import { getAgeTheme } from "@/lib/age-theme"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  Trophy,
  Zap,
  Coins,
  Flame,
  BookOpen,
  Bell,
  Moon,
  Globe,
  LogOut,
  Loader2,
  User as UserIcon,
} from "lucide-react"

const ageGroupLabels: Record<string, string> = {
  kids: "Niño Explorador",
  teens: "Joven Financiero",
  adults: "Adulto Pro",
}

export default function ProfilePage() {
  const { user, isLoading, logout } = useAuth()
  const router = useRouter()
  const [notifications, setNotifications] = useState(true)
  const [darkReminders, setDarkReminders] = useState(false)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <Loader2 className="w-10 h-10 animate-spin text-emerald-600" />
      </div>
    )
  }

  if (!user) return null

  const theme = getAgeTheme(user.ageGroup)
  const isKids = user.ageGroup === "kids"
  const isTeens = user.ageGroup === "teens"

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const stats = [
    { icon: Trophy, label: "Cursos", value: user.coursesCompleted },
    { icon: Zap, label: "XP", value: user.xp },
    { icon: Coins, label: "Monedas", value: user.coins },
    { icon: Flame, label: "Racha", value: `${user.currentStreak}d` },
  ]

  return (
    <div className={`min-h-screen ${theme.pageBg}`}>
      {/* Header */}
      <header className={`border-b ${isTeens ? "border-slate-800 bg-slate-900/60" : isKids ? "border-amber-200 bg-white/70" : "border-slate-200 bg-white"} backdrop-blur sticky top-0 z-40`}>
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push("/dashboard")}
            className={isTeens ? "text-slate-300 hover:text-white hover:bg-slate-800" : theme.mutedText}
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Volver
          </Button>
          <h1 className={`font-bold ${theme.text} ${isKids ? "text-xl" : "text-base"}`}>Mi perfil</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl space-y-6">
        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`${theme.cardBg} ${theme.cardBorder} ${theme.rounded} p-6`}
        >
          <div className="flex items-center gap-4">
            <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${theme.primaryGradient} flex items-center justify-center text-3xl font-bold text-white shrink-0`}>
              {isKids ? "🦸" : user.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <h2 className={`text-2xl font-bold ${theme.text}`}>{user.name}</h2>
              <p className={`text-sm ${theme.mutedText}`}>{user.email}</p>
              <span className={`inline-block mt-2 text-xs font-medium px-3 py-1 rounded-full bg-gradient-to-r ${theme.primaryGradient} text-white`}>
                {ageGroupLabels[user.ageGroup]} · Nivel {user.level}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className={`${theme.cardBg} ${theme.cardBorder} ${theme.rounded} p-4 text-center`}>
              <stat.icon className={`w-6 h-6 mx-auto mb-2 ${theme.accentText}`} />
              <p className={`text-xl font-bold ${theme.text}`}>{stat.value}</p>
              <p className={`text-xs ${theme.mutedText}`}>{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={`${theme.cardBg} ${theme.cardBorder} ${theme.rounded} p-6`}
        >
          <h3 className={`font-bold mb-4 ${theme.text}`}>Configuración</h3>
          <div className="space-y-1">
            <SettingToggle
              icon={<Bell className="w-5 h-5" />}
              label="Notificaciones"
              description="Recibe recordatorios para estudiar"
              enabled={notifications}
              onToggle={() => setNotifications((v) => !v)}
              theme={theme}
            />
            <SettingToggle
              icon={<Moon className="w-5 h-5" />}
              label="Recordatorio diario"
              description="Te avisamos para mantener tu racha"
              enabled={darkReminders}
              onToggle={() => setDarkReminders((v) => !v)}
              theme={theme}
            />
            <button
              onClick={() => router.push("/courses")}
              className={`w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-500/5 ${theme.text}`}
            >
              <BookOpen className={`w-5 h-5 ${theme.mutedText}`} />
              <span className="flex-1 text-left text-sm font-medium">Explorar cursos</span>
            </button>
            <button
              className={`w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-500/5 ${theme.text}`}
            >
              <Globe className={`w-5 h-5 ${theme.mutedText}`} />
              <span className="flex-1 text-left text-sm font-medium">Idioma: Español</span>
            </button>
          </div>
        </motion.div>

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Button
            variant="outline"
            onClick={handleLogout}
            className="w-full text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
          >
            <LogOut className="w-4 h-4 mr-2" /> Cerrar sesión
          </Button>
        </motion.div>
      </main>
    </div>
  )
}

function SettingToggle({
  icon,
  label,
  description,
  enabled,
  onToggle,
  theme,
}: {
  icon: React.ReactNode
  label: string
  description: string
  enabled: boolean
  onToggle: () => void
  theme: ReturnType<typeof getAgeTheme>
}) {
  return (
    <div className="flex items-center gap-3 p-3">
      <span className={theme.mutedText}>{icon}</span>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium ${theme.text}`}>{label}</p>
        <p className={`text-xs ${theme.mutedText}`}>{description}</p>
      </div>
      <button
        onClick={onToggle}
        role="switch"
        aria-checked={enabled}
        aria-label={label}
        className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
          enabled ? `bg-gradient-to-r ${theme.primaryGradient}` : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
            enabled ? "translate-x-5" : ""
          }`}
        />
      </button>
    </div>
  )
}
