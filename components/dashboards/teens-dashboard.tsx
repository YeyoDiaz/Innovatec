"use client"

import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { User } from "@/lib/auth-context"
import { Course, getCoursesByAgeGroup } from "@/lib/courses-data"
import Chatbot from "@/components/chatbot/chatbot"
import WalletPanel from "@/components/wallet/wallet"
import { 
  Coins, 
  Flame,
  TrendingUp,
  Play,
  Clock,
  BookOpen,
  Target,
  Zap,
  BarChart3,
  ChevronRight,
  Award,
  Wallet,
  Lightbulb,
  Rocket,
  LogOut
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface TeensDashboardProps {
  user: User
  onLogout: () => void
}

const categoryColors: Record<string, { bg: string, text: string, border: string }> = {
  "Presupuesto": { bg: "bg-blue-500/10", text: "text-blue-600", border: "border-blue-500/20" },
  "Emprendimiento": { bg: "bg-emerald-500/10", text: "text-emerald-600", border: "border-emerald-500/20" },
  "Tecnología": { bg: "bg-violet-500/10", text: "text-violet-600", border: "border-violet-500/20" },
  "Inversión": { bg: "bg-amber-500/10", text: "text-amber-600", border: "border-amber-500/20" }
}

const categoryIcons: Record<string, React.ReactNode> = {
  "Presupuesto": <Wallet className="w-4 h-4" />,
  "Emprendimiento": <Rocket className="w-4 h-4" />,
  "Tecnología": <Zap className="w-4 h-4" />,
  "Inversión": <TrendingUp className="w-4 h-4" />
}

export default function TeensDashboard({ user, onLogout }: TeensDashboardProps) {
  const router = useRouter()
  const courses = getCoursesByAgeGroup("teens")
  const xpForNextLevel = 750
  const xpProgress = (user.xp % xpForNextLevel) / xpForNextLevel * 100
  const nextCourse = courses.find((c) => c.progress > 0 && c.progress < 100) ?? courses[0]

  return (
    <>
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Gradient background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-4"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-xl font-bold">EcoFiNext</h1>
                  <p className="text-xs text-slate-400">Tu futuro financiero</p>
                </div>
              </div>
            </motion.div>

            <div className="flex items-center gap-4">
              {/* Stats Pills */}
              <motion.div 
                className="hidden md:flex items-center gap-3"
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center gap-2 bg-slate-800/50 rounded-full px-4 py-2 border border-slate-700/50">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-medium">{user.currentStreak} días</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-800/50 rounded-full px-4 py-2 border border-slate-700/50">
                  <Coins className="w-4 h-4 text-amber-400" />
                  <span className="text-sm font-medium">{user.coins}</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-800/50 rounded-full px-4 py-2 border border-slate-700/50">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm font-medium">{user.xp} XP</span>
                </div>
              </motion.div>

              {/* User Menu */}
              <motion.div 
                className="flex items-center gap-3"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
              >
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-slate-400">Nivel {user.level}</p>
                </div>
                <button
                  onClick={() => router.push("/profile")}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center font-bold hover:ring-2 hover:ring-cyan-400/50 transition"
                  aria-label="Ver mi perfil"
                >
                  {user.name.charAt(0)}
                </button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={onLogout}
                  className="text-slate-400 hover:text-white hover:bg-slate-800"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <motion.div
          className="mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <h2 className="text-3xl font-bold mb-2">
            Hey, {user.name} <span className="inline-block animate-pulse">👋</span>
          </h2>
          <p className="text-slate-400">Sigue construyendo tu futuro financiero</p>
        </motion.div>

        {/* Progress Card */}
        <motion.div
          className="mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700/50 backdrop-blur-xl overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <CardContent className="p-6 relative">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20">
                      <Award className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Nivel {user.level}</h3>
                      <p className="text-sm text-slate-400">{user.xp % xpForNextLevel} / {xpForNextLevel} XP</p>
                    </div>
                  </div>
                  <div className="h-3 bg-slate-700/50 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${xpProgress}%` }}
                      transition={{ delay: 0.5, duration: 1 }}
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    {xpForNextLevel - (user.xp % xpForNextLevel)} XP para el siguiente nivel
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { icon: BookOpen, value: user.coursesCompleted, label: "Cursos" },
                    { icon: Flame, value: user.currentStreak, label: "Racha" },
                    { icon: Target, value: "85%", label: "Promedio" },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      className="text-center p-3 rounded-xl bg-slate-800/50 border border-slate-700/50"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
                    >
                      <stat.icon className="w-5 h-5 mx-auto mb-2 text-slate-400" />
                      <p className="text-xl font-bold">{stat.value}</p>
                      <p className="text-xs text-slate-500">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Tips */}
        <motion.div
          className="mb-8 p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/20">
              <Lightbulb className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-emerald-300">Tip del día</p>
              <p className="text-sm text-slate-400">Antes de comprar algo, espera 24 horas. Si aún lo quieres, entonces considera comprarlo.</p>
            </div>
          </div>
        </motion.div>

        {/* Wallet Section */}
        <motion.section
          className="mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          <h3 className="text-xl font-bold mb-4">Tu dinero</h3>
          <WalletPanel ageGroup="teens" />
        </motion.section>

        {/* Courses Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <motion.h3 
              className="text-xl font-bold"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
            >
              Continúa aprendiendo
            </motion.h3>
            <motion.button 
              onClick={() => router.push("/courses")}
              className="text-sm text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              whileHover={{ x: 5 }}
            >
              Ver todos <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {courses.map((course, i) => (
              <TeenCourseCard key={course.id} course={course} index={i} />
            ))}
          </div>
        </section>

        {/* Weekly Challenge */}
        <motion.section
          className="mt-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-gradient-to-br from-violet-500/10 to-purple-500/10 border-violet-500/20 overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-violet-500/20">
                  <BarChart3 className="w-5 h-5 text-violet-400" />
                </div>
                Reto Semanal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h4 className="font-semibold mb-1">Registra tus gastos por 7 días</h4>
                  <p className="text-sm text-slate-400">Anota cada cosa que compres esta semana y categorízala</p>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1 text-sm text-amber-400">
                      <Coins className="w-4 h-4" /> +100 monedas
                    </div>
                    <div className="flex items-center gap-1 text-sm text-cyan-400">
                      <Zap className="w-4 h-4" /> +200 XP
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-violet-400">5/7</p>
                    <p className="text-xs text-slate-500">días</p>
                  </div>
                  <Button
                    className="bg-violet-600 hover:bg-violet-700"
                    onClick={() => router.push("/profile")}
                  >
                    Ver progreso
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.section>
      </main>
    </div>
    <Chatbot ageGroup="teens" />
    </>
  )
}

function TeenCourseCard({ course, index }: { course: Course, index: number }) {
  const router = useRouter()
  const categoryStyle = categoryColors[course.category] || categoryColors["Presupuesto"]
  const icon = categoryIcons[course.category]
  const isCompleted = course.progress === 100

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 + index * 0.1 }}
    >
      <Card className="bg-slate-800/30 border-slate-700/50 hover:border-slate-600/50 transition-all group overflow-hidden">
        <CardContent className="p-0">
          <div className="flex">
            {/* Progress indicator */}
            <div className="w-1.5 bg-slate-700">
              <motion.div
                className={`h-full ${isCompleted ? "bg-emerald-500" : "bg-gradient-to-b from-cyan-500 to-blue-500"}`}
                initial={{ height: 0 }}
                animate={{ height: `${course.progress}%` }}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
            </div>

            <div className="flex-1 p-5">
              <div className="flex items-start justify-between mb-3">
                <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${categoryStyle.bg} ${categoryStyle.text} ${categoryStyle.border} border`}>
                  {icon}
                  {course.category}
                </div>
                {isCompleted && (
                  <div className="px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium">
                    Completado
                  </div>
                )}
              </div>

              <h4 className="font-semibold text-lg mb-2 group-hover:text-cyan-400 transition-colors">
                {course.title}
              </h4>
              <p className="text-sm text-slate-400 mb-4">{course.description}</p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" /> {course.lessons} lecciones
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-cyan-400 font-medium">{course.progress}%</span>
                  <Button 
                    size="sm" 
                    onClick={() => router.push(`/courses/${course.id}`)}
                    className={isCompleted 
                      ? "bg-slate-700 hover:bg-slate-600" 
                      : "bg-cyan-600 hover:bg-cyan-700"
                    }
                  >
                    {isCompleted ? "Revisar" : course.progress > 0 ? (
                      <>
                        <Play className="w-3 h-3 mr-1" fill="currentColor" />
                        Continuar
                      </>
                    ) : "Empezar"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
