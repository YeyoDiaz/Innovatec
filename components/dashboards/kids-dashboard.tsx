"use client"

import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { User } from "@/lib/auth-context"
import { Course, getCoursesByAgeGroup, kidsAchievements } from "@/lib/courses-data"
import Chatbot from "@/components/chatbot/chatbot"
import Wallet from "@/components/wallet/wallet"
import { 
  Coins, 
  Flame,
  Star,
  Trophy,
  Sparkles,
  Play,
  Gift,
  Target,
  Rocket,
  Crown,
  Heart,
  Zap
} from "lucide-react"

interface KidsDashboardProps {
  user: User
  onLogout: () => void
}

const categoryIcons: Record<string, React.ReactNode> = {
  "Ahorro": <Coins className="w-6 h-6" />,
  "Gastos": <Target className="w-6 h-6" />,
  "Metas": <Rocket className="w-6 h-6" />,
  "Educación": <Sparkles className="w-6 h-6" />
}

const categoryColors: Record<string, string> = {
  "Ahorro": "from-amber-400 to-orange-500",
  "Gastos": "from-pink-400 to-rose-500",
  "Metas": "from-cyan-400 to-blue-500",
  "Educación": "from-emerald-400 to-teal-500"
}

const floatingEmojis = ["💰", "⭐", "🎯", "🚀", "💎", "🏆", "🎮", "📚"]

export default function KidsDashboard({ user, onLogout }: KidsDashboardProps) {
  const router = useRouter()
  const courses = getCoursesByAgeGroup("kids")
  const xpForNextLevel = 500
  const xpProgress = (user.xp % xpForNextLevel) / xpForNextLevel * 100
  const nextCourse = courses.find((c) => c.progress > 0 && c.progress < 100) ?? courses[0]

  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-pink-50 overflow-hidden">
      {/* Floating animated elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {floatingEmojis.map((emoji, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl opacity-20"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: typeof window !== 'undefined' ? window.innerHeight + 50 : 800
            }}
            animate={{
              y: -100,
              rotate: [0, 360],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: i * 2,
              ease: "linear"
            }}
          >
            {emoji}
          </motion.div>
        ))}
      </div>

      {/* Header */}
      <header className="relative bg-gradient-to-r from-amber-400 via-orange-400 to-pink-400 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <svg className="absolute bottom-0 w-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path 
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" 
              fill="rgba(255,255,255,0.1)" 
            />
          </svg>
        </div>
        <div className="container mx-auto px-4 py-6 relative z-10">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-4"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
            >
              <motion.button
                className="relative"
                onClick={() => router.push("/profile")}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="Ver mi perfil"
              >
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-3xl border-4 border-white/50 shadow-lg">
                  🦸
                </div>
                <motion.div 
                  className="absolute -bottom-1 -right-1 bg-yellow-300 text-yellow-800 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold border-2 border-white shadow"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {user.level}
                </motion.div>
              </motion.button>
              <div>
                <h1 className="text-2xl font-bold drop-shadow-lg">¡Hola, {user.name}!</h1>
                <p className="text-white/80 text-sm">Super Ahorrador Nivel {user.level}</p>
              </div>
            </motion.div>

            <div className="flex items-center gap-3">
              {/* Streak */}
              <motion.div 
                className="bg-white/20 backdrop-blur rounded-full px-4 py-2 flex items-center gap-2 shadow-lg"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                >
                  <Flame className="w-5 h-5 text-yellow-300" fill="currentColor" />
                </motion.div>
                <span className="font-bold">{user.currentStreak}</span>
              </motion.div>

              {/* Coins */}
              <motion.div 
                className="bg-white/20 backdrop-blur rounded-full px-4 py-2 flex items-center gap-2 shadow-lg"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Coins className="w-5 h-5 text-yellow-300" />
                </motion.div>
                <span className="font-bold">{user.coins}</span>
              </motion.div>

              <motion.button
                onClick={onLogout}
                className="bg-white/20 backdrop-blur rounded-full px-4 py-2 text-sm font-medium hover:bg-white/30 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Salir
              </motion.button>
            </div>
          </div>

          {/* XP Progress Bar */}
          <motion.div 
            className="mt-6 bg-white/20 rounded-full p-1"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="relative h-6 rounded-full overflow-hidden bg-white/10">
              <motion.div 
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${xpProgress}%` }}
                transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-bold text-white drop-shadow">
                  {user.xp} / {xpForNextLevel} XP para Nivel {user.level + 1}
                </span>
              </div>
              <motion.div
                className="absolute right-2 top-1/2 -translate-y-1/2"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Star className="w-4 h-4 text-yellow-300" fill="currentColor" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Daily Challenge Banner */}
        <motion.div
          className="mb-8 relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 p-6 text-white shadow-xl"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <motion.div
                className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Gift className="w-8 h-8" />
              </motion.div>
              <div>
                <h2 className="text-xl font-bold">¡Misión del Día!</h2>
                <p className="text-white/80">Completa una lección y gana 50 monedas extra</p>
              </div>
            </div>
            <motion.button
              onClick={() => router.push(`/courses/${nextCourse.id}`)}
              className="bg-white text-pink-600 font-bold px-6 py-3 rounded-full shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ¡Vamos! 🎯
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Trophy, label: "Cursos", value: user.coursesCompleted, color: "from-amber-400 to-orange-500", emoji: "🏆" },
            { icon: Zap, label: "XP Total", value: user.xp, color: "from-cyan-400 to-blue-500", emoji: "⚡" },
            { icon: Crown, label: "Nivel", value: user.level, color: "from-purple-400 to-pink-500", emoji: "👑" },
            { icon: Heart, label: "Racha", value: `${user.currentStreak} días`, color: "from-rose-400 to-red-500", emoji: "🔥" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className={`bg-gradient-to-br ${stat.color} p-4 rounded-2xl text-white shadow-lg relative overflow-hidden`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
            >
              <div className="absolute top-2 right-2 text-2xl opacity-50">{stat.emoji}</div>
              <p className="text-white/80 text-sm font-medium">{stat.label}</p>
              <p className="text-2xl font-bold mt-1">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Wallet Section */}
        <motion.section
          className="mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-br from-pink-400 to-rose-500 rounded-xl">
              <Coins className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Mi Dinero</h2>
          </div>
          <Wallet ageGroup="kids" />
        </motion.section>

        {/* Courses Section */}
        <section className="mb-8">
          <motion.div 
            className="flex items-center gap-3 mb-6"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <div className="p-2 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Mis Aventuras</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {courses.map((course, i) => (
              <CourseCardKids key={course.id} course={course} index={i} />
            ))}
          </div>
        </section>

        {/* Achievements Section */}
        <section>
          <motion.div 
            className="flex items-center gap-3 mb-6"
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <div className="p-2 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Mis Logros</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {kidsAchievements.map((achievement, i) => (
              <motion.div
                key={achievement.id}
                className={`p-4 rounded-2xl border-2 ${
                  achievement.unlocked 
                    ? "bg-gradient-to-br from-yellow-100 to-amber-100 border-yellow-300" 
                    : "bg-slate-100 border-slate-200"
                } text-center relative overflow-hidden`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div 
                  className={`text-4xl mb-2 ${!achievement.unlocked && "grayscale opacity-50"}`}
                  animate={achievement.unlocked ? { rotate: [0, 10, -10, 0] } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {achievement.icon === "star" ? "⭐" : 
                   achievement.icon === "piggy" ? "🐷" :
                   achievement.icon === "fire" ? "🔥" : "🧭"}
                </motion.div>
                <h3 className={`font-bold text-sm ${achievement.unlocked ? "text-amber-800" : "text-slate-400"}`}>
                  {achievement.title}
                </h3>
                {!achievement.unlocked && (
                  <div className="mt-2">
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-slate-400 rounded-full"
                        style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                      />
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{achievement.progress}/{achievement.maxProgress}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
    <Chatbot ageGroup="kids" />
    </>
  )
}

function CourseCardKids({ course, index }: { course: Course, index: number }) {
  const router = useRouter()
  const color = categoryColors[course.category] || "from-slate-400 to-slate-500"
  const icon = categoryIcons[course.category] || <Sparkles className="w-6 h-6" />
  const isCompleted = course.progress === 100

  return (
    <motion.div
      className="bg-white rounded-3xl shadow-lg overflow-hidden border-2 border-transparent hover:border-amber-300 transition-colors"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3 + index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      {/* Thumbnail */}
      <div className={`h-32 bg-gradient-to-br ${color} relative overflow-hidden`}>
        <div className="absolute inset-0 flex items-center justify-center text-white/30 text-6xl">
          {course.thumbnail === "piggy" ? "🐷" :
           course.thumbnail === "shopping" ? "🛒" :
           course.thumbnail === "treasure" ? "💎" : "🌍"}
        </div>
        {isCompleted && (
          <motion.div 
            className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-lg"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring" }}
          >
            <Trophy className="w-5 h-5 text-amber-500" />
          </motion.div>
        )}
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <div className="bg-white/20 backdrop-blur rounded-full px-3 py-1 text-white text-xs font-medium flex items-center gap-1">
            <Coins className="w-3 h-3" /> +{course.coinsReward}
          </div>
          <div className="bg-white/20 backdrop-blur rounded-full px-3 py-1 text-white text-xs font-medium flex items-center gap-1">
            <Zap className="w-3 h-3" /> +{course.xpReward} XP
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <div className={`p-1.5 rounded-lg bg-gradient-to-br ${color} text-white`}>
            {icon}
          </div>
          <span className="text-xs font-medium text-slate-500">{course.category}</span>
        </div>
        
        <h3 className="font-bold text-lg text-slate-800 mb-2">{course.title}</h3>
        <p className="text-sm text-slate-500 mb-4">{course.description}</p>

        {/* Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>{course.lessons} lecciones</span>
            <span className="font-bold text-amber-600">{course.progress}%</span>
          </div>
          <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              className={`h-full bg-gradient-to-r ${color} rounded-full`}
              initial={{ width: 0 }}
              animate={{ width: `${course.progress}%` }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </div>
        </div>

        <motion.button
          onClick={() => router.push(`/courses/${course.id}`)}
          className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 ${
            isCompleted 
              ? "bg-emerald-100 text-emerald-700"
              : `bg-gradient-to-r ${color} text-white shadow-lg`
          }`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isCompleted ? (
            <>Completado ✓</>
          ) : course.progress > 0 ? (
            <>
              <Play className="w-4 h-4" fill="currentColor" />
              Continuar
            </>
          ) : (
            <>
              <Rocket className="w-4 h-4" />
              ¡Empezar!
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  )
}
