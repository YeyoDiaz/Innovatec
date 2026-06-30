"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"
import { useAuth, AgeGroup } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Coins, 
  GraduationCap, 
  Users, 
  Sparkles, 
  TrendingUp,
  Loader2,
  Eye,
  EyeOff,
  ChevronRight,
  Star
} from "lucide-react"

const ageGroupConfig = {
  kids: {
    label: "Niños",
    sublabel: "6-12 años",
    icon: Sparkles,
    colors: "from-amber-400 via-orange-400 to-pink-400",
    bgColor: "bg-gradient-to-br from-amber-100 to-pink-100",
    borderColor: "border-amber-300",
    description: "Aprende jugando con actividades coloridas y divertidas"
  },
  teens: {
    label: "Jóvenes", 
    sublabel: "13-17 años",
    icon: TrendingUp,
    colors: "from-cyan-400 via-blue-500 to-indigo-500",
    bgColor: "bg-gradient-to-br from-cyan-100 to-indigo-100",
    borderColor: "border-cyan-300",
    description: "Domina tus EcoFi con herramientas modernas"
  },
  adults: {
    label: "Adultos",
    sublabel: "18+ años",
    icon: GraduationCap,
    colors: "from-emerald-500 via-teal-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-emerald-100 to-teal-100",
    borderColor: "border-emerald-300",
    description: "Estrategias profesionales para tu crecimiento financiero"
  }
}

export default function LoginPage() {
  const router = useRouter()
  const { login, register } = useAuth()
  const [isLogin, setIsLogin] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<AgeGroup | null>(null)
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      if (isLogin) {
        const success = await login(formData.email, formData.password)
        if (success) {
          router.push("/dashboard")
        } else {
          setError("Credenciales incorrectas. Prueba con: kid@EcoFi.com / demo123")
        }
      } else {
        if (!selectedAgeGroup) {
          setError("Por favor selecciona tu grupo de edad")
          setIsLoading(false)
          return
        }
        const success = await register(formData.name, formData.email, formData.password, selectedAgeGroup)
        if (success) {
          router.push("/dashboard")
        }
      }
    } catch {
      setError("Ocurrió un error. Intenta de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-20 left-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10"
      >
        {/* Logo & Title */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.div
              className="p-3 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-pink-500 shadow-lg shadow-orange-500/25"
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Coins className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-pink-400 bg-clip-text text-transparent">
              EcoFi
            </h1>
          </div>
          <p className="text-slate-400">Educación financiera para todas las edades</p>
        </motion.div>

        <Card className="border-slate-700/50 bg-slate-800/50 backdrop-blur-xl shadow-2xl">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-2xl text-center text-white">
              {isLogin ? "Bienvenido de vuelta" : "Crear cuenta"}
            </CardTitle>
            <CardDescription className="text-center text-slate-400">
              {isLogin 
                ? "Ingresa tus credenciales para continuar" 
                : "Comienza tu aventura financiera hoy"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">Nombre</label>
                      <Input
                        type="text"
                        placeholder="Tu nombre"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500/20"
                        required={!isLogin}
                      />
                    </div>

                    {/* Age Group Selection */}
                    <div className="space-y-3">
                      <label className="text-sm font-medium text-slate-300">Selecciona tu edad</label>
                      <div className="grid gap-3">
                        {(Object.keys(ageGroupConfig) as AgeGroup[]).map((group) => {
                          const config = ageGroupConfig[group]
                          const Icon = config.icon
                          return (
                            <motion.button
                              key={group}
                              type="button"
                              onClick={() => setSelectedAgeGroup(group)}
                              className={`relative p-4 rounded-xl border-2 transition-all text-left ${
                                selectedAgeGroup === group
                                  ? `${config.borderColor} ${config.bgColor}`
                                  : "border-slate-600 bg-slate-700/30 hover:bg-slate-700/50"
                              }`}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`p-2 rounded-lg bg-gradient-to-br ${config.colors}`}>
                                  <Icon className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1">
                                  <div className={`font-semibold ${selectedAgeGroup === group ? "text-slate-800" : "text-white"}`}>
                                    {config.label}
                                  </div>
                                  <div className={`text-xs ${selectedAgeGroup === group ? "text-slate-600" : "text-slate-400"}`}>
                                    {config.sublabel}
                                  </div>
                                </div>
                                {selectedAgeGroup === group && (
                                  <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center"
                                  >
                                    <Star className="w-4 h-4 text-white fill-white" />
                                  </motion.div>
                                )}
                              </div>
                            </motion.button>
                          )
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Email</label>
                <Input
                  type="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500/20"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Contraseña</label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-500 focus:border-amber-500 focus:ring-amber-500/20 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-sm text-red-400 bg-red-500/10 px-3 py-2 rounded-lg"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 hover:from-amber-600 hover:via-orange-600 hover:to-pink-600 text-white font-semibold py-6 text-lg shadow-lg shadow-orange-500/25"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    {isLogin ? "Iniciar Sesión" : "Crear Cuenta"}
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-700" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-slate-800 px-2 text-slate-500">O</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsLogin(!isLogin)
                  setError("")
                  setSelectedAgeGroup(null)
                }}
                className="w-full border-slate-600 bg-transparent text-slate-300 hover:bg-slate-700/50 hover:text-white"
              >
                {isLogin ? "Crear una cuenta nueva" : "Ya tengo una cuenta"}
              </Button>

              {isLogin && (
                <div className="pt-4 border-t border-slate-700/50">
                  <p className="text-xs text-slate-500 text-center mb-3">Usuarios de prueba:</p>
                  <div className="grid gap-2 text-xs">
                    {[
                      { email: "kid@EcoFi.com", label: "Niños", color: "text-amber-400" },
                      { email: "teen@EcoFi.com", label: "Jóvenes", color: "text-cyan-400" },
                      { email: "adult@EcoFi.com", label: "Adultos", color: "text-emerald-400" },
                    ].map((demo) => (
                      <button
                        key={demo.email}
                        type="button"
                        onClick={() => setFormData({ ...formData, email: demo.email, password: "demo123" })}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors group`}
                      >
                        <Users className={`w-3 h-3 ${demo.color}`} />
                        <span className="text-slate-400 group-hover:text-white transition-colors">{demo.label}:</span>
                        <span className={`${demo.color}`}>{demo.email}</span>
                      </button>
                    ))}
                    <p className="text-slate-600 text-center mt-1">Contraseña: demo123</p>
                  </div>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
