import { AgeGroup } from "./auth-context"

export interface Course {
  id: string
  title: string
  description: string
  ageGroup: AgeGroup
  thumbnail: string
  duration: string
  lessons: number
  progress: number
  category: string
  difficulty: "beginner" | "intermediate" | "advanced"
  xpReward: number
  coinsReward: number
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlocked: boolean
  progress: number
  maxProgress: number
}

// Kids courses - fun and engaging
export const kidsCourses: Course[] = [
  {
    id: "k1",
    title: "La Alcancía Mágica",
    description: "Aprende a ahorrar monedas y ver crecer tu dinero como magia",
    ageGroup: "kids",
    thumbnail: "piggy",
    duration: "15 min",
    lessons: 5,
    progress: 80,
    category: "Ahorro",
    difficulty: "beginner",
    xpReward: 100,
    coinsReward: 25
  },
  {
    id: "k2",
    title: "Misión: Compras Inteligentes",
    description: "Conviértete en un detective del ahorro en el supermercado",
    ageGroup: "kids",
    thumbnail: "shopping",
    duration: "20 min",
    lessons: 6,
    progress: 45,
    category: "Gastos",
    difficulty: "beginner",
    xpReward: 120,
    coinsReward: 30
  },
  {
    id: "k3",
    title: "El Tesoro de las Metas",
    description: "Aprende a guardar para conseguir ese juguete especial",
    ageGroup: "kids",
    thumbnail: "treasure",
    duration: "18 min",
    lessons: 5,
    progress: 0,
    category: "Metas",
    difficulty: "beginner",
    xpReward: 110,
    coinsReward: 28
  },
  {
    id: "k4",
    title: "Monedas del Mundo",
    description: "Viaja y conoce el dinero de diferentes países",
    ageGroup: "kids",
    thumbnail: "world",
    duration: "25 min",
    lessons: 8,
    progress: 100,
    category: "Educación",
    difficulty: "intermediate",
    xpReward: 150,
    coinsReward: 40
  }
]

// Teen courses - more practical
export const teensCourses: Course[] = [
  {
    id: "t1",
    title: "Tu Primer Presupuesto",
    description: "Domina el arte de administrar tu mesada como un pro",
    ageGroup: "teens",
    thumbnail: "budget",
    duration: "30 min",
    lessons: 8,
    progress: 65,
    category: "Presupuesto",
    difficulty: "beginner",
    xpReward: 200,
    coinsReward: 50
  },
  {
    id: "t2",
    title: "Emprendimiento Juvenil",
    description: "Ideas para ganar tu propio dinero de forma creativa",
    ageGroup: "teens",
    thumbnail: "startup",
    duration: "45 min",
    lessons: 10,
    progress: 30,
    category: "Emprendimiento",
    difficulty: "intermediate",
    xpReward: 300,
    coinsReward: 75
  },
  {
    id: "t3",
    title: "Banca Digital 101",
    description: "Todo sobre apps de banco, tarjetas y pagos online",
    ageGroup: "teens",
    thumbnail: "digital",
    duration: "35 min",
    lessons: 7,
    progress: 0,
    category: "Tecnología",
    difficulty: "beginner",
    xpReward: 220,
    coinsReward: 55
  },
  {
    id: "t4",
    title: "Inversiones para Principiantes",
    description: "Conceptos básicos de cómo hacer crecer tu dinero",
    ageGroup: "teens",
    thumbnail: "invest",
    duration: "50 min",
    lessons: 12,
    progress: 100,
    category: "Inversión",
    difficulty: "intermediate",
    xpReward: 350,
    coinsReward: 90
  }
]

// Adult courses - professional
export const adultsCourses: Course[] = [
  {
    id: "a1",
    title: "EcoFi Personales Completas",
    description: "Guía integral para organizar tus EcoFi del hogar",
    ageGroup: "adults",
    thumbnail: "personal",
    duration: "2 hrs",
    lessons: 15,
    progress: 75,
    category: "EcoFi Personales",
    difficulty: "beginner",
    xpReward: 500,
    coinsReward: 120
  },
  {
    id: "a2",
    title: "Inversión en Bolsa",
    description: "Aprende a invertir en acciones y fondos de inversión",
    ageGroup: "adults",
    thumbnail: "stocks",
    duration: "3 hrs",
    lessons: 20,
    progress: 40,
    category: "Inversiones",
    difficulty: "intermediate",
    xpReward: 750,
    coinsReward: 180
  },
  {
    id: "a3",
    title: "Planificación para el Retiro",
    description: "Estrategias para asegurar tu futuro financiero",
    ageGroup: "adults",
    thumbnail: "retirement",
    duration: "2.5 hrs",
    lessons: 18,
    progress: 0,
    category: "Planificación",
    difficulty: "intermediate",
    xpReward: 650,
    coinsReward: 150
  },
  {
    id: "a4",
    title: "Impuestos y Declaraciones",
    description: "Optimiza tu declaración y aprovecha deducciones",
    ageGroup: "adults",
    thumbnail: "taxes",
    duration: "2 hrs",
    lessons: 14,
    progress: 100,
    category: "Impuestos",
    difficulty: "advanced",
    xpReward: 600,
    coinsReward: 140
  }
]

export const kidsAchievements: Achievement[] = [
  { id: "a1", title: "Primer Ahorro", description: "Completaste tu primera lección", icon: "star", unlocked: true, progress: 1, maxProgress: 1 },
  { id: "a2", title: "Super Ahorrador", description: "Ahorra 100 monedas", icon: "piggy", unlocked: true, progress: 100, maxProgress: 100 },
  { id: "a3", title: "Racha de 7 días", description: "Estudia 7 días seguidos", icon: "fire", unlocked: true, progress: 7, maxProgress: 7 },
  { id: "a4", title: "Explorador", description: "Completa 5 cursos", icon: "compass", unlocked: false, progress: 3, maxProgress: 5 },
]

export function getCoursesByAgeGroup(ageGroup: AgeGroup): Course[] {
  switch (ageGroup) {
    case "kids":
      return kidsCourses
    case "teens":
      return teensCourses
    case "adults":
      return adultsCourses
  }
}

export const allCourses: Course[] = [...kidsCourses, ...teensCourses, ...adultsCourses]

export function getCourseById(id: string): Course | undefined {
  return allCourses.find((c) => c.id === id)
}

export interface Lesson {
  id: string
  title: string
  description: string
  duration: string
  type: "video" | "reading" | "quiz" | "activity"
  completed: boolean
}

// Lesson templates per category to give each course meaningful lesson titles
const lessonTemplatesByCategory: Record<string, string[]> = {
  // Kids
  "Ahorro": ["¿Qué es el dinero?", "Mi primera alcancía", "Guardar un poquito cada día", "Contar mis ahorros", "¡A celebrar lo ahorrado!"],
  "Gastos": ["Necesito vs. quiero", "Comparar precios", "El detective de ofertas", "Mi lista de compras", "Decisiones inteligentes", "Repaso divertido"],
  "Metas": ["¿Qué quiero lograr?", "Poner una meta", "El plan para ahorrar", "Seguir mi progreso", "¡Logré mi meta!"],
  "Educación": ["El dinero por el mundo", "Monedas y billetes", "Países y sus monedas", "El valor de cambiar dinero", "Curiosidades del dinero", "Juego de monedas", "Repaso global", "Examen final"],
  // Teens
  "Presupuesto": ["¿Por qué presupuestar?", "Ingresos y egresos", "La regla 50/30/20", "Crear tu primer presupuesto", "Apps para controlar gastos", "Ahorrar para tus metas", "Errores comunes", "Reto final"],
  "Emprendimiento": ["Mentalidad emprendedora", "Detectar oportunidades", "Tu idea de negocio", "Calcular costos y ganancias", "Vender por redes", "Atención al cliente", "Reinvertir tus ganancias", "Plan de negocio simple", "Caso de éxito", "Proyecto final"],
  "Tecnología": ["Bancos digitales", "Tarjetas de débito y crédito", "Pagos seguros online", "Evitar fraudes", "Transferencias y QR", "Apps de EcoFi", "Tu identidad digital"],
  "Inversión": ["¿Qué es invertir?", "Riesgo y rendimiento", "Interés compuesto", "Tipos de inversiones", "Diversificar", "Fondos de inversión", "Tu perfil de inversor", "Primeros pasos", "Errores a evitar", "Plan a largo plazo", "Simulación", "Evaluación"],
  // Adults
  "EcoFi Personales": ["Diagnóstico financiero", "Fondo de emergencia", "Presupuesto familiar", "Control de deudas", "Optimizar gastos", "Metas a corto plazo", "Metas a largo plazo", "Seguros básicos", "Crédito saludable", "Automatizar ahorros", "Patrimonio neto", "Hábitos financieros", "Educar a la familia", "Herramientas digitales", "Plan integral"],
  "Inversiones": ["Fundamentos de la bolsa", "Acciones y bonos", "Análisis fundamental", "Análisis técnico", "ETFs y fondos", "Diversificación de cartera", "Gestión del riesgo", "Horizonte de inversión", "Dividendos", "Psicología del inversor", "Plataformas de inversión", "Costos y comisiones", "Rebalanceo", "Estrategias pasivas", "Estrategias activas", "Impuestos sobre inversiones", "Construir tu cartera", "Casos prácticos", "Errores frecuentes", "Evaluación final"],
  "Planificación": ["¿Por qué planificar el retiro?", "Calcular cuánto necesitas", "Sistemas de pensiones", "Planes privados", "Interés compuesto en el tiempo", "Inversión para el retiro", "Diversificar tus fuentes", "Proteger tu patrimonio", "Ajustar el plan", "Retiro anticipado", "Herencia y legado", "Salud y EcoFi", "Estilo de vida", "Errores comunes", "Plan de acción", "Seguimiento anual", "Asesoría profesional", "Plan final"],
  "Impuestos": ["Conceptos básicos de impuestos", "Tipos de impuestos", "Tu declaración paso a paso", "Ingresos gravables", "Deducciones permitidas", "Créditos fiscales", "Documentación necesaria", "Errores que cuestan caro", "Impuestos y negocios", "Optimización fiscal", "Calendario fiscal", "Casos prácticos", "Herramientas digitales", "Evaluación final"],
}

const lessonTypeRotation: Lesson["type"][] = ["video", "reading", "activity", "quiz"]

// Generate lessons for a course; lessons before the progress threshold are marked completed
export function getLessonsForCourse(course: Course): Lesson[] {
  const templates = lessonTemplatesByCategory[course.category] || []
  const completedCount = Math.round((course.progress / 100) * course.lessons)

  return Array.from({ length: course.lessons }, (_, i) => {
    const title = templates[i] || `Lección ${i + 1}`
    return {
      id: `${course.id}-l${i + 1}`,
      title,
      description: `Lección ${i + 1} de ${course.lessons} del curso "${course.title}".`,
      duration: `${5 + (i % 4) * 3} min`,
      type: i === course.lessons - 1 ? "quiz" : lessonTypeRotation[i % 3],
      completed: i < completedCount,
    }
  })
}
