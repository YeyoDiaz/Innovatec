"use client"

import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { User } from "@/lib/auth-context"
import { Course, getCoursesByAgeGroup } from "@/lib/courses-data"
import Chatbot from "@/components/chatbot/chatbot"
import Wallet from "@/components/wallet/wallet"
import { 
  Coins, 
  TrendingUp,
  Play,
  Clock,
  BookOpen,
  Target,
  BarChart3,
  ChevronRight,
  Award,
  Settings,
  Bell,
  Calendar,
  PiggyBank,
  Briefcase,
  LineChart,
  FileText,
  CheckCircle2,
  Circle,
  LogOut,
  GraduationCap
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface AdultsDashboardProps {
  user: User
  onLogout: () => void
}

const categoryIcons: Record<string, React.ReactNode> = {
  "EcoFi Personales": <PiggyBank className="w-4 h-4" />,
  "Inversiones": <LineChart className="w-4 h-4" />,
  "Planificación": <Calendar className="w-4 h-4" />,
  "Impuestos": <FileText className="w-4 h-4" />
}

const weeklyGoals = [
  { id: 1, title: "Completar 3 lecciones", progress: 2, total: 3, completed: false },
  { id: 2, title: "Actualizar presupuesto mensual", progress: 1, total: 1, completed: true },
  { id: 3, title: "Revisar inversiones", progress: 0, total: 1, completed: false },
]

export default function AdultsDashboard({ user, onLogout }: AdultsDashboardProps) {
  const router = useRouter()
  const courses = getCoursesByAgeGroup("adults")
  const xpForNextLevel = 1000
  const xpProgress = (user.xp % xpForNextLevel) / xpForNextLevel * 100
  const totalHoursLearned = 24
  const completionRate = 78
  const nextCourse = courses.find((c) => c.progress > 0 && c.progress < 100) ?? courses[0]

  return (
    <>
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <motion.div 
              className="flex items-center gap-3"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
            >
              <div className="p-2 rounded-lg bg-emerald-600">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-slate-900">EcoFiPro</h1>
              </div>
            </motion.div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {[
                { label: "Dashboard", path: "/dashboard" },
                { label: "Cursos", path: "/courses" },
                { label: "Progreso", path: "/profile" },
                { label: "Comunidad", path: "/profile" },
              ].map((item, i) => (
                <motion.button
                  key={item.label}
                  onClick={() => router.push(item.path)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    i === 0 ? "bg-emerald-50 text-emerald-700" : "text-slate-600 hover:bg-slate-100"
                  }`}
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            {/* Right side */}
            <motion.div 
              className="flex items-center gap-3"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
            >
              <Button variant="ghost" size="icon" className="text-slate-500" onClick={() => router.push("/profile")} aria-label="Notificaciones">
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-slate-500" onClick={() => router.push("/profile")} aria-label="Configuración">
                <Settings className="w-5 h-5" />
              </Button>
              <div className="h-8 w-px bg-slate-200" />
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-500">Nivel {user.level}</p>
                </div>
                <button
                  onClick={() => router.push("/profile")}
                  className="w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center text-white font-medium hover:bg-emerald-700 transition"
                  aria-label="Ver mi perfil"
                >
                  {user.name.charAt(0)}
                </button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={onLogout}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Left 2 columns */}
          <div className="lg:col-span-2 space-y-8">
            {/* Welcome Banner */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              <Card className="bg-gradient-to-br from-emerald-600 to-teal-600 text-white border-0 overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                <CardContent className="p-6 relative">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Bienvenido, {user.name}</h2>
                      <p className="text-emerald-100">Continúa donde lo dejaste y alcanza tus metas financieras.</p>
                    </div>
                    <Button
                      className="bg-white text-emerald-700 hover:bg-emerald-50 shrink-0"
                      onClick={() => router.push(`/courses/${nextCourse.id}`)}
                    >
                      Continuar curso <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {[
                { icon: BookOpen, label: "Cursos completados", value: user.coursesCompleted, color: "text-emerald-600", bg: "bg-emerald-50" },
                { icon: Clock, label: "Horas de estudio", value: totalHoursLearned, color: "text-blue-600", bg: "bg-blue-50" },
                { icon: Target, label: "Tasa de completado", value: `${completionRate}%`, color: "text-amber-600", bg: "bg-amber-50" },
                { icon: Award, label: "Certificados", value: 3, color: "text-violet-600", bg: "bg-violet-50" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                >
                  <Card className="border-slate-200">
                    <CardContent className="p-4">
                      <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                        <stat.icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                      <p className="text-xs text-slate-500">{stat.label}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Courses Section */}
            <motion.section
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Tus cursos</h3>
                <Button
                  variant="ghost"
                  className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                  onClick={() => router.push("/courses")}
                >
                  Ver catálogo <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>

              <div className="space-y-4">
                {courses.map((course, i) => (
                  <AdultCourseCard key={course.id} course={course} index={i} />
                ))}
              </div>
            </motion.section>
          </div>

          {/* Sidebar - Right column */}
          <div className="space-y-6">
            {/* Wallet */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.15 }}
            >
              <Wallet ageGroup="adults" />
            </motion.div>

            {/* Progress Card */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-slate-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Tu progreso</CardTitle>
                  <CardDescription>Nivel {user.level} - {user.xp} XP</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-500">Progreso al nivel {user.level + 1}</span>
                        <span className="font-medium text-slate-900">{Math.round(xpProgress)}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-emerald-500 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${xpProgress}%` }}
                          transition={{ delay: 0.5, duration: 1 }}
                        />
                      </div>
                      <p className="text-xs text-slate-400 mt-1">
                        {xpForNextLevel - (user.xp % xpForNextLevel)} XP restantes
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded bg-amber-50">
                            <Coins className="w-4 h-4 text-amber-600" />
                          </div>
                          <span className="text-sm text-slate-600">Créditos</span>
                        </div>
                        <span className="font-semibold text-slate-900">{user.coins}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Weekly Goals */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-slate-200">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Metas semanales</CardTitle>
                    <span className="text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-1 rounded-full">
                      1/3 completadas
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {weeklyGoals.map((goal) => (
                    <div 
                      key={goal.id}
                      className={`flex items-start gap-3 p-3 rounded-lg ${
                        goal.completed ? "bg-emerald-50" : "bg-slate-50"
                      }`}
                    >
                      {goal.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium ${goal.completed ? "text-emerald-700" : "text-slate-700"}`}>
                          {goal.title}
                        </p>
                        {!goal.completed && (
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-emerald-500 rounded-full"
                                style={{ width: `${(goal.progress / goal.total) * 100}%` }}
                              />
                            </div>
                            <span className="text-xs text-slate-500">{goal.progress}/{goal.total}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="border-slate-200 bg-gradient-to-br from-slate-800 to-slate-900 text-white">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-white/10">
                      <BarChart3 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Racha actual</p>
                      <p className="text-xs text-slate-400">Sigue así</p>
                    </div>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">{user.currentStreak}</span>
                    <span className="text-slate-400">días consecutivos</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">
                    Tu mejor racha: 28 días
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Upcoming */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="border-slate-200">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    Próximamente
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 border border-blue-100">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                        <Briefcase className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">Webinar: Inversiones 2024</p>
                        <p className="text-xs text-slate-500">Mañana a las 19:00</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-slate-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">Nuevo curso disponible</p>
                        <p className="text-xs text-slate-500">Criptomonedas 101</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
    <Chatbot ageGroup="adults" />
    </>
  )
}

function AdultCourseCard({ course, index }: { course: Course, index: number }) {
  const router = useRouter()
  const icon = categoryIcons[course.category] || <BookOpen className="w-4 h-4" />
  const isCompleted = course.progress === 100

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.25 + index * 0.05 }}
    >
      <Card className="border-slate-200 hover:border-emerald-200 hover:shadow-md transition-all group">
        <CardContent className="p-0">
          <div className="flex items-stretch">
            {/* Course thumbnail/indicator */}
            <div className={`w-2 shrink-0 ${isCompleted ? "bg-emerald-500" : "bg-slate-200"}`}>
              <div 
                className="bg-emerald-500 transition-all"
                style={{ height: `${course.progress}%` }}
              />
            </div>

            <div className="flex-1 p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                      {icon}
                      {course.category}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      course.difficulty === "beginner" ? "bg-emerald-100 text-emerald-700" :
                      course.difficulty === "intermediate" ? "bg-amber-100 text-amber-700" :
                      "bg-red-100 text-red-700"
                    }`}>
                      {course.difficulty === "beginner" ? "Principiante" :
                       course.difficulty === "intermediate" ? "Intermedio" : "Avanzado"}
                    </span>
                  </div>

                  <h4 className="font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors mb-1">
                    {course.title}
                  </h4>
                  <p className="text-sm text-slate-500 line-clamp-1">{course.description}</p>

                  <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {course.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" /> {course.lessons} lecciones
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" /> +{course.xpReward} XP
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3 shrink-0">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-slate-900">{course.progress}%</p>
                    <p className="text-xs text-slate-400">completado</p>
                  </div>
                  <Button 
                    size="sm"
                    onClick={() => router.push(`/courses/${course.id}`)}
                    className={isCompleted 
                      ? "bg-slate-100 text-slate-700 hover:bg-slate-200" 
                      : "bg-emerald-600 hover:bg-emerald-700"
                    }
                  >
                    {isCompleted ? "Revisar" : course.progress > 0 ? (
                      <>
                        <Play className="w-3 h-3 mr-1" fill="currentColor" />
                        Continuar
                      </>
                    ) : "Comenzar"}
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
