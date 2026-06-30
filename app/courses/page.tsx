"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useAuth } from "@/lib/auth-context"
import { getCoursesByAgeGroup } from "@/lib/courses-data"
import { getAgeTheme } from "@/lib/age-theme"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  Clock,
  BookOpen,
  Coins,
  Zap,
  Play,
  Search,
  Loader2,
} from "lucide-react"

export default function CoursesCatalogPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<string>("Todos")

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const courses = useMemo(
    () => (user ? getCoursesByAgeGroup(user.ageGroup) : []),
    [user]
  )

  const categories = useMemo(() => {
    const set = new Set(courses.map((c) => c.category))
    return ["Todos", ...Array.from(set)]
  }, [courses])

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchesCategory = activeCategory === "Todos" || c.category === activeCategory
      const matchesQuery =
        query.trim() === "" ||
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.description.toLowerCase().includes(query.toLowerCase())
      return matchesCategory && matchesQuery
    })
  }, [courses, activeCategory, query])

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
          <h1 className={`font-bold ${theme.text} ${isKids ? "text-xl" : "text-base"}`}>
            {isKids ? "Todas mis aventuras" : "Catálogo de cursos"}
          </h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Search */}
        <div className="mb-6 max-w-md">
          <div className={`flex items-center gap-2 px-4 py-2.5 ${theme.cardBg} ${theme.cardBorder} rounded-full`}>
            <Search className={`w-4 h-4 ${theme.mutedText}`} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar curso..."
              className={`flex-1 bg-transparent outline-none text-sm ${theme.text} placeholder:${theme.mutedText}`}
            />
          </div>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? `bg-gradient-to-r ${theme.primaryGradient} text-white`
                  : `${theme.cardBg} ${theme.cardBorder} ${theme.mutedText}`
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <p className={`${theme.mutedText} text-center py-12`}>No se encontraron cursos.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((course, i) => {
              const isCompleted = course.progress === 100
              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`${theme.cardBg} ${theme.cardBorder} ${theme.rounded} overflow-hidden flex flex-col`}
                >
                  <div className={`h-28 bg-gradient-to-br ${theme.primaryGradient} relative flex items-center justify-center`}>
                    {isKids && (
                      <span className="text-5xl opacity-40">
                        {course.thumbnail === "piggy" ? "🐷" : course.thumbnail === "shopping" ? "🛒" : course.thumbnail === "treasure" ? "💎" : "🌍"}
                      </span>
                    )}
                    <span className="absolute top-3 left-3 bg-white/20 backdrop-blur text-white text-xs font-medium px-2.5 py-1 rounded-full">
                      {course.category}
                    </span>
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className={`font-bold mb-1 ${theme.text}`}>{course.title}</h3>
                    <p className={`text-sm ${theme.mutedText} mb-4 flex-1`}>{course.description}</p>
                    <div className={`flex items-center gap-3 text-xs ${theme.mutedText} mb-4`}>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {course.duration}</span>
                      <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {course.lessons}</span>
                      <span className="flex items-center gap-1 text-amber-500"><Coins className="w-3.5 h-3.5" /> {course.coinsReward}</span>
                    </div>
                    {course.progress > 0 && !isCompleted && (
                      <div className="h-1.5 bg-slate-200/40 rounded-full overflow-hidden mb-4">
                        <div className={`h-full bg-gradient-to-r ${theme.primaryGradient} rounded-full`} style={{ width: `${course.progress}%` }} />
                      </div>
                    )}
                    <Button
                      className={`${theme.primaryBtn} w-full`}
                      onClick={() => router.push(`/courses/${course.id}`)}
                    >
                      {isCompleted ? (
                        "Revisar"
                      ) : course.progress > 0 ? (
                        <><Play className="w-4 h-4 mr-1" fill="currentColor" /> Continuar</>
                      ) : (
                        "Empezar"
                      )}
                    </Button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
