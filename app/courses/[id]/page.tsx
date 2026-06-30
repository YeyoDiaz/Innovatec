"use client"

import { useEffect, useMemo, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useAuth } from "@/lib/auth-context"
import { getCourseById, getLessonsForCourse, Lesson } from "@/lib/courses-data"
import { getAgeTheme } from "@/lib/age-theme"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  Play,
  CheckCircle2,
  Circle,
  Clock,
  BookOpen,
  Video,
  FileText,
  HelpCircle,
  Activity,
  Coins,
  Zap,
  Loader2,
  Award,
} from "lucide-react"

const typeIcons: Record<Lesson["type"], React.ReactNode> = {
  video: <Video className="w-4 h-4" />,
  reading: <FileText className="w-4 h-4" />,
  quiz: <HelpCircle className="w-4 h-4" />,
  activity: <Activity className="w-4 h-4" />,
}

const typeLabels: Record<Lesson["type"], string> = {
  video: "Video",
  reading: "Lectura",
  quiz: "Quiz",
  activity: "Actividad",
}

export default function CoursePage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const params = useParams()
  const courseId = params.id as string

  const course = useMemo(() => getCourseById(courseId), [courseId])
  const [lessons, setLessons] = useState<Lesson[]>([])
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null)

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  useEffect(() => {
    if (course) {
      const generated = getLessonsForCourse(course)
      setLessons(generated)
      // active lesson = first incomplete, or first lesson
      const firstIncomplete = generated.find((l) => !l.completed)
      setActiveLessonId(firstIncomplete?.id ?? generated[0]?.id ?? null)
    }
  }, [course])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <Loader2 className="w-10 h-10 animate-spin text-emerald-600" />
      </div>
    )
  }

  if (!user) return null

  const theme = getAgeTheme(user.ageGroup)

  if (!course) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${theme.pageBg}`}>
        <div className="text-center">
          <p className={`text-lg font-semibold mb-4 ${theme.text}`}>Curso no encontrado</p>
          <Button className={theme.primaryBtn} onClick={() => router.push("/courses")}>
            Ver todos los cursos
          </Button>
        </div>
      </div>
    )
  }

  const completedCount = lessons.filter((l) => l.completed).length
  const progress = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0
  const activeLesson = lessons.find((l) => l.id === activeLessonId) ?? null
  const isKids = user.ageGroup === "kids"

  const toggleLesson = (id: string) => {
    setLessons((prev) =>
      prev.map((l) => (l.id === id ? { ...l, completed: !l.completed } : l))
    )
  }

  const completeAndNext = () => {
    if (!activeLesson) return
    setLessons((prev) =>
      prev.map((l) => (l.id === activeLesson.id ? { ...l, completed: true } : l))
    )
    const idx = lessons.findIndex((l) => l.id === activeLesson.id)
    const next = lessons[idx + 1]
    if (next) setActiveLessonId(next.id)
  }

  return (
    <div className={`min-h-screen ${theme.pageBg}`}>
      {/* Header */}
      <header className={`border-b ${user.ageGroup === "teens" ? "border-slate-800 bg-slate-900/60" : user.ageGroup === "kids" ? "border-amber-200 bg-white/70" : "border-slate-200 bg-white"} backdrop-blur sticky top-0 z-40`}>
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push("/dashboard")}
            className={user.ageGroup === "teens" ? "text-slate-300 hover:text-white hover:bg-slate-800" : theme.mutedText}
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Volver
          </Button>
          <div className="flex-1 min-w-0">
            <p className={`text-xs ${theme.mutedText}`}>{course.category}</p>
            <h1 className={`font-bold truncate ${theme.text} ${isKids ? "text-xl" : "text-base"}`}>{course.title}</h1>
          </div>
          <Button variant="ghost" size="sm" onClick={() => router.push("/courses")} className={user.ageGroup === "teens" ? "text-slate-300 hover:text-white hover:bg-slate-800" : theme.mutedText}>
            Catálogo
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 grid lg:grid-cols-3 gap-8">
        {/* Player / content - left */}
        <div className="lg:col-span-2 space-y-6">
          {/* Video / content area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`${theme.cardBg} ${theme.cardBorder} ${theme.rounded} overflow-hidden`}
          >
            <div className={`aspect-video bg-gradient-to-br ${theme.primaryGradient} flex items-center justify-center relative`}>
              {isKids && (
                <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-30">
                  {course.thumbnail === "piggy" ? "🐷" : course.thumbnail === "shopping" ? "🛒" : course.thumbnail === "treasure" ? "💎" : "🌍"}
                </div>
              )}
              <motion.button
                onClick={completeAndNext}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative z-10 w-20 h-20 rounded-full bg-white/90 flex items-center justify-center shadow-xl"
                aria-label="Reproducir lección"
              >
                <Play className="w-8 h-8 text-slate-900 ml-1" fill="currentColor" />
              </motion.button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${theme.accentText}`}>
                  {activeLesson ? typeIcons[activeLesson.type] : <BookOpen className="w-4 h-4" />}
                  {activeLesson ? typeLabels[activeLesson.type] : "Lección"}
                </span>
                {activeLesson && (
                  <span className={`text-xs ${theme.mutedText} flex items-center gap-1`}>
                    <Clock className="w-3 h-3" /> {activeLesson.duration}
                  </span>
                )}
              </div>
              <h2 className={`text-xl font-bold mb-2 ${theme.text}`}>
                {activeLesson?.title ?? course.title}
              </h2>
              <p className={`${theme.mutedText} mb-6`}>
                {activeLesson?.description ?? course.description}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button onClick={completeAndNext} className={theme.primaryBtn}>
                  {isKids ? "¡Terminé esta lección!" : "Marcar como completada y seguir"}
                </Button>
                {activeLesson?.completed && (
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                    <CheckCircle2 className="w-4 h-4" /> Completada
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          {/* About this course */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`${theme.cardBg} ${theme.cardBorder} ${theme.rounded} p-6`}
          >
            <h3 className={`font-bold mb-3 ${theme.text}`}>{isKids ? "¿Qué vas a aprender?" : "Sobre este curso"}</h3>
            <p className={`${theme.mutedText} mb-4`}>{course.description}</p>
            <div className="flex flex-wrap gap-4">
              <div className={`flex items-center gap-2 text-sm ${theme.mutedText}`}>
                <BookOpen className="w-4 h-4" /> {course.lessons} lecciones
              </div>
              <div className={`flex items-center gap-2 text-sm ${theme.mutedText}`}>
                <Clock className="w-4 h-4" /> {course.duration}
              </div>
              <div className="flex items-center gap-2 text-sm text-amber-500">
                <Coins className="w-4 h-4" /> +{course.coinsReward} monedas
              </div>
              <div className={`flex items-center gap-2 text-sm ${theme.accentText}`}>
                <Zap className="w-4 h-4" /> +{course.xpReward} XP
              </div>
            </div>
          </motion.div>
        </div>

        {/* Lessons list - right */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`${theme.cardBg} ${theme.cardBorder} ${theme.rounded} p-5`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className={`font-bold ${theme.text}`}>{isKids ? "Mis lecciones" : "Contenido del curso"}</h3>
              <span className={`text-xs font-medium ${theme.accentText}`}>{progress}%</span>
            </div>
            <div className="h-2 bg-slate-200/40 rounded-full overflow-hidden mb-4">
              <motion.div
                className={`h-full bg-gradient-to-r ${theme.primaryGradient} rounded-full`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6 }}
              />
            </div>

            <ul className="space-y-2">
              {lessons.map((lesson, i) => {
                const isActive = lesson.id === activeLessonId
                return (
                  <li key={lesson.id}>
                    <button
                      onClick={() => setActiveLessonId(lesson.id)}
                      className={`w-full text-left flex items-center gap-3 p-3 rounded-xl transition-colors ${
                        isActive
                          ? user.ageGroup === "teens"
                            ? "bg-slate-700/60"
                            : theme.softBg
                          : "hover:bg-slate-500/5"
                      }`}
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleLesson(lesson.id)
                        }}
                        aria-label={lesson.completed ? "Marcar como pendiente" : "Marcar como completada"}
                      >
                        {lesson.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        ) : (
                          <Circle className={`w-5 h-5 shrink-0 ${theme.mutedText}`} />
                        )}
                      </button>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${theme.text}`}>
                          {i + 1}. {lesson.title}
                        </p>
                        <span className={`text-xs flex items-center gap-1 ${theme.mutedText}`}>
                          {typeIcons[lesson.type]} {typeLabels[lesson.type]} · {lesson.duration}
                        </span>
                      </div>
                    </button>
                  </li>
                )
              })}
            </ul>
          </motion.div>

          {progress === 100 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`${theme.cardBg} ${theme.cardBorder} ${theme.rounded} p-5 text-center`}
            >
              <Award className="w-10 h-10 mx-auto mb-2 text-amber-500" />
              <p className={`font-bold ${theme.text}`}>{isKids ? "¡Curso completado!" : "Curso completado"}</p>
              <p className={`text-sm ${theme.mutedText} mb-3`}>
                {isKids ? "¡Ganaste tus monedas y XP!" : `Has ganado ${course.coinsReward} monedas y ${course.xpReward} XP.`}
              </p>
              <Button className={`${theme.primaryBtn} w-full`} onClick={() => router.push("/courses")}>
                Explorar más cursos
              </Button>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  )
}
