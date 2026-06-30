import { AgeGroup } from "./auth-context"

export interface FAQItem {
  keywords: string[]
  question: string
  answer: string
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

// Configuracion por grupo de edad
export const chatbotConfig: Record<AgeGroup, {
  name: string
  avatar: string
  greeting: string
  personality: string
}> = {
  kids: {
    name: "Monedita",
    avatar: "🐷",
    greeting: "¡Hola amiguito! Soy Monedita, tu cerdito ahorrador. ¿En qué te puedo ayudar hoy? 🌟",
    personality: "friendly, fun, uses simple words, emojis, and encouragement"
  },
  teens: {
    name: "FinBot",
    avatar: "🤖",
    greeting: "Hey! Soy FinBot, tu asistente financiero. ¿Qué onda? ¿En qué te ayudo?",
    personality: "casual, modern, relatable, uses some slang"
  },
  adults: {
    name: "Asistente EcoFi",
    avatar: "💼",
    greeting: "Bienvenido al asistente de EcoFi. ¿En qué puedo ayudarle hoy?",
    personality: "professional, clear, concise, formal"
  }
}

// FAQs por grupo de edad
export const faqsByAgeGroup: Record<AgeGroup, FAQItem[]> = {
  kids: [
    {
      keywords: ["ahorrar", "guardar", "dinero", "alcancia"],
      question: "¿Cómo puedo ahorrar dinero?",
      answer: "¡Ahorrar es super fácil! 🐷 Cada vez que recibas dinero, guarda un poquito en tu alcancía antes de gastar. Si recibes $10, puedes guardar $3 y usar $7. ¡Así tu alcancía crecerá y crecerá! 🌟"
    },
    {
      keywords: ["moneda", "monedas", "ganar", "conseguir", "puntos"],
      question: "¿Cómo gano monedas en la app?",
      answer: "¡Puedes ganar moneditas de muchas formas! 🎮 Completa lecciones, responde quizzes, mantén tu racha de días seguidos y cumple las misiones diarias. ¡Entre más aprendas, más monedas ganas! 💰"
    },
    {
      keywords: ["curso", "lección", "aprender", "clase"],
      question: "¿Cómo empiezo un curso?",
      answer: "¡Es muy fácil! Ve a 'Mis Aventuras', escoge el curso que más te guste y presiona el botón '¡Empezar!'. Cada lección es como un juego donde aprendes cosas geniales sobre el dinero. 🚀"
    },
    {
      keywords: ["nivel", "subir", "xp", "experiencia"],
      question: "¿Cómo subo de nivel?",
      answer: "¡Cada vez que completas lecciones y misiones ganas XP (puntos de experiencia)! ⭐ Cuando juntes suficientes XP, subirás de nivel automáticamente. ¡Sigue aprendiendo para ser el mejor Super Ahorrador! 🦸"
    },
    {
      keywords: ["racha", "días", "streak"],
      question: "¿Qué es la racha?",
      answer: "¡La racha son los días seguidos que has estudiado! 🔥 Si estudias hoy y mañana, ¡tienes 2 días de racha! Intenta no romperla para ganar premios especiales. ¡Tú puedes! 💪"
    },
    {
      keywords: ["premio", "logro", "medalla", "trofeo"],
      question: "¿Cómo gano logros?",
      answer: "Los logros son como medallas especiales que ganas por hacer cosas increíbles. 🏆 Por ejemplo: completar tu primer curso, ahorrar en tu alcancía virtual, o mantener una racha de 7 días. ¡Colecciónalos todos! 🎖️"
    },
    {
      keywords: ["contraseña", "clave", "olvidé", "entrar"],
      question: "Olvidé mi contraseña",
      answer: "¡No te preocupes! Pídele ayuda a mamá o papá para recuperar tu contraseña. Ellos pueden escribir a soporte@EcoFis.com y te ayudaremos enseguida. 💌"
    }
  ],
  teens: [
    {
      keywords: ["ahorrar", "guardar", "dinero", "ahorro"],
      question: "¿Cómo puedo ahorrar mejor?",
      answer: "El truco está en la regla 50/30/20: 50% para necesidades, 30% para gustos y 20% para ahorro. Si recibes $100, guarda $20 antes de gastar en cualquier cosa. También puedes usar apps de ahorro automático. 💡"
    },
    {
      keywords: ["invertir", "inversión", "cripto", "acciones", "bolsa"],
      question: "¿Puedo invertir siendo menor de edad?",
      answer: "Técnicamente no puedes abrir cuentas de inversión siendo menor, pero puedes aprender todo ahora para estar listo. Nuestros cursos te enseñan los fundamentos. También existen cuentas custodiales donde tus papás pueden invertir a tu nombre. 📈"
    },
    {
      keywords: ["presupuesto", "gastar", "gastos", "control"],
      question: "¿Cómo hago un presupuesto?",
      answer: "Anota todo lo que recibes (mesada, trabajos, regalos) y todo lo que gastas durante un mes. Categoriza tus gastos (comida, transporte, diversión). Usa una app o spreadsheet. Así verás dónde se va tu dinero y podrás ajustar. 📊"
    },
    {
      keywords: ["emprender", "negocio", "ganar", "trabajo", "dinero extra"],
      question: "¿Cómo puedo ganar dinero extra?",
      answer: "Hay varias opciones legales para menores: tutorías a niños más pequeños, diseño gráfico freelance, edición de videos, reventa de productos, cuidado de mascotas, o trabajos de verano. Revisa nuestro curso de Emprendimiento Juvenil para más ideas. 💸"
    },
    {
      keywords: ["curso", "lección", "clase", "aprender"],
      question: "¿Cómo funcionan los cursos?",
      answer: "Cada curso tiene varias lecciones en video + ejercicios prácticos. Completas a tu ritmo, ganas XP por cada lección y monedas por terminar el curso. También hay retos semanales para aplicar lo aprendido. 🎯"
    },
    {
      keywords: ["certificado", "diploma"],
      question: "¿Los cursos dan certificado?",
      answer: "¡Sí! Al completar un curso recibes un certificado digital que puedes compartir en tus redes o agregar a tu perfil. Cada certificado tiene un código único verificable. 🎓"
    },
    {
      keywords: ["contraseña", "cuenta", "problema", "error"],
      question: "Tengo problemas con mi cuenta",
      answer: "Para problemas de cuenta, prueba primero cerrar sesión y volver a entrar. Si el problema persiste, contacta a soporte: soporte@EcoFit.com o escríbenos al chat de WhatsApp: +52 55 1234 5678. 📱"
    }
  ],
  adults: [
    {
      keywords: ["ahorrar", "ahorro", "guardar", "fondo"],
      question: "¿Cuánto debería ahorrar mensualmente?",
      answer: "La recomendación general es ahorrar al menos el 20% de sus ingresos netos. Priorice: 1) Fondo de emergencia (3-6 meses de gastos), 2) Eliminar deudas de alto interés, 3) Inversión para retiro. Ajuste según su situación particular."
    },
    {
      keywords: ["invertir", "inversión", "portafolio", "dónde"],
      question: "¿Dónde debería invertir?",
      answer: "Depende de su perfil de riesgo y horizonte temporal. Para principiantes recomendamos: CETES o fondos de inversión de bajo riesgo. Para horizontes largos: ETFs diversificados o fondos indexados. Nuestro curso 'Estrategias de Inversión' cubre esto en detalle."
    },
    {
      keywords: ["deuda", "deudas", "pagar", "tarjeta", "crédito"],
      question: "¿Cómo manejo mis deudas?",
      answer: "Dos estrategias populares: 1) Avalancha: pague primero las deudas con mayor tasa de interés. 2) Bola de nieve: pague primero las más pequeñas para ganar momentum psicológico. En ambas, mantenga pagos mínimos en todas las demás. Considere consolidación si tiene múltiples deudas."
    },
    {
      keywords: ["retiro", "jubilación", "afore", "pensión"],
      question: "¿Cómo planifico mi retiro?",
      answer: "Comience lo antes posible por el poder del interés compuesto. Opciones: maximice sus aportaciones al AFORE, considere un PPR (Plan Personal de Retiro) para beneficios fiscales, diversifique con inversiones adicionales. Nuestro curso 'Planificación para el Retiro' detalla estrategias específicas."
    },
    {
      keywords: ["impuesto", "impuestos", "sat", "deducir", "fiscal"],
      question: "¿Cómo puedo optimizar mis impuestos?",
      answer: "Estrategias legales incluyen: maximizar deducciones personales (gastos médicos, educación, seguros), aportaciones a PPR, donativos a organizaciones autorizadas. Si es freelance o tiene negocio, considere el régimen fiscal más conveniente. Nuestro módulo de Impuestos cubre esto detalladamente."
    },
    {
      keywords: ["certificado", "diploma", "acreditación"],
      question: "¿Los certificados tienen validez oficial?",
      answer: "Nuestros certificados son reconocidos en el ámbito empresarial y educativo, aunque no tienen validez oficial de la SEP. Cada certificado incluye un código QR verificable y puede añadirse a su perfil de LinkedIn. Varias empresas los reconocen para desarrollo profesional."
    },
    {
      keywords: ["curso", "catálogo", "contenido", "qué aprendo"],
      question: "¿Qué cursos están disponibles?",
      answer: "Ofrecemos cursos en: EcoFirsonales, Inversiones (desde básico hasta avanzado), Planificación para el Retiro, Impuestos, Bienes Raíces, y Emprendimiento Financiero. Cada curso incluye videos, material descargable, ejercicios prácticos y evaluaciones."
    },
    {
      keywords: ["precio", "costo", "membresía", "pagar", "suscripción"],
      question: "¿Cuáles son los planes de suscripción?",
      answer: "Ofrecemos: Plan Básico (gratuito con acceso limitado), Plan Pro ($299/mes con acceso completo), y Plan Anual ($2,499/año con 30% de descuento). Todos incluyen certificados. Empresas pueden solicitar planes corporativos a corporativo@EcoFi.com."
    },
    {
      keywords: ["soporte", "ayuda", "contacto", "problema", "error"],
      question: "¿Cómo contacto a soporte?",
      answer: "Puede contactarnos por: Email: soporte@EcoFi.com (respuesta en 24h), WhatsApp: +52 55 1234 5678 (L-V 9am-6pm), o agendar una llamada desde su perfil. Para temas urgentes de facturación: facturacion@EcoFi.com."
    }
  ]
}

// Contactos de soporte
export const supportContacts: Record<AgeGroup, {
  email: string
  whatsapp?: string
  phone?: string
  hours: string
}> = {
  kids: {
    email: "ayuda@EcoFis.com",
    hours: "Pide a tus papás que nos escriban"
  },
  teens: {
    email: "soporte@EcoFit.com",
    whatsapp: "+52 55 1234 5678",
    hours: "Lunes a Viernes 9am - 8pm"
  },
  adults: {
    email: "soporte@EcoFi.com",
    whatsapp: "+52 55 1234 5678",
    phone: "+52 55 9876 5432",
    hours: "Lunes a Viernes 9am - 6pm"
  }
}

// Funcion para encontrar respuesta
export function findAnswer(query: string, ageGroup: AgeGroup): string | null {
  const faqs = faqsByAgeGroup[ageGroup]
  const queryLower = query.toLowerCase()
  
  for (const faq of faqs) {
    const matchCount = faq.keywords.filter(keyword => 
      queryLower.includes(keyword.toLowerCase())
    ).length
    
    if (matchCount >= 1) {
      return faq.answer
    }
  }
  
  return null
}

// Respuestas por defecto cuando no hay match
export const defaultResponses: Record<AgeGroup, string> = {
  kids: "¡Ups! No entendí muy bien tu pregunta. 🤔 Pero no te preocupes, puedes preguntarme sobre:\n\n• Cómo ahorrar dinero 🐷\n• Cómo ganar monedas 💰\n• Cómo funcionan los cursos 📚\n• Tus logros y niveles ⭐\n\nSi necesitas más ayuda, pídele a mamá o papá que escriban a: ayuda@EcoFis.com",
  teens: "Hmm, no tengo info específica sobre eso. 🤔 Puedo ayudarte con:\n\n• Tips de ahorro e inversión\n• Cómo hacer presupuesto\n• Cursos y certificados\n• Emprendimiento\n• Problemas técnicos\n\n¿O prefieres hablar con alguien del equipo? Escríbenos a soporte@EcoFit.com o al WhatsApp +52 55 1234 5678",
  adults: "No dispongo de información específica sobre esa consulta. Puedo asistirle con:\n\n• Estrategias de ahorro e inversión\n• Planificación de retiro\n• Optimización fiscal\n• Información sobre cursos y certificaciones\n• Soporte técnico\n\nPara consultas personalizadas, contacte a nuestro equipo:\n📧 soporte@EcoFi.com\n📱 WhatsApp: +52 55 1234 5678\n📞 Tel: +52 55 9876 5432"
}
