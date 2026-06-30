import { AgeGroup } from "./auth-context"

export interface AgeTheme {
  // page
  pageBg: string
  // surfaces
  cardBg: string
  cardBorder: string
  mutedText: string
  text: string
  // brand
  primaryBtn: string
  primaryGradient: string
  accentText: string
  softBg: string
  // misc
  rounded: string
  label: string
}

export const ageThemes: Record<AgeGroup, AgeTheme> = {
  kids: {
    pageBg: "bg-gradient-to-br from-amber-50 via-orange-50 to-pink-50",
    cardBg: "bg-white",
    cardBorder: "border-2 border-amber-200",
    mutedText: "text-slate-500",
    text: "text-slate-800",
    primaryBtn: "bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:from-amber-500 hover:to-orange-600",
    primaryGradient: "from-amber-400 to-orange-500",
    accentText: "text-orange-600",
    softBg: "bg-amber-100",
    rounded: "rounded-3xl",
    label: "Aventuras",
  },
  teens: {
    pageBg: "bg-slate-950 text-white",
    cardBg: "bg-slate-800/40",
    cardBorder: "border border-slate-700/50",
    mutedText: "text-slate-400",
    text: "text-white",
    primaryBtn: "bg-cyan-600 text-white hover:bg-cyan-700",
    primaryGradient: "from-cyan-500 to-blue-600",
    accentText: "text-cyan-400",
    softBg: "bg-slate-800/60",
    rounded: "rounded-2xl",
    label: "Cursos",
  },
  adults: {
    pageBg: "bg-slate-50",
    cardBg: "bg-white",
    cardBorder: "border border-slate-200",
    mutedText: "text-slate-500",
    text: "text-slate-900",
    primaryBtn: "bg-emerald-600 text-white hover:bg-emerald-700",
    primaryGradient: "from-emerald-600 to-teal-600",
    accentText: "text-emerald-600",
    softBg: "bg-emerald-50",
    rounded: "rounded-xl",
    label: "Catálogo",
  },
}

export function getAgeTheme(ageGroup: AgeGroup): AgeTheme {
  return ageThemes[ageGroup]
}
