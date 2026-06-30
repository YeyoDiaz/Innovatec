"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

export type AgeGroup = "kids" | "teens" | "adults"

export interface User {
  id: string
  name: string
  email: string
  ageGroup: AgeGroup
  avatar?: string
  level: number
  xp: number
  coins: number
  coursesCompleted: number
  currentStreak: number
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string, ageGroup: AgeGroup) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock users for demo purposes
const mockUsers: Record<string, { password: string; user: User }> = {
  "kid@ecofi.com": {
    password: "demo123",
    user: {
      id: "1",
      name: "Sofía",
      email: "kid@ecofi.com",
      ageGroup: "kids",
      level: 5,
      xp: 2450,
      coins: 380,
      coursesCompleted: 3,
      currentStreak: 7
    }
  },
  "teen@ecofi.com": {
    password: "demo123",
    user: {
      id: "2",
      name: "Carlos",
      email: "teen@ecofi.com",
      ageGroup: "teens",
      level: 8,
      xp: 5200,
      coins: 890,
      coursesCompleted: 6,
      currentStreak: 12
    }
  },
  "adult@ecofi.com": {
    password: "demo123",
    user: {
      id: "3",
      name: "María García",
      email: "adult@ecofi.com",
      ageGroup: "adults",
      level: 12,
      xp: 8900,
      coins: 1250,
      coursesCompleted: 10,
      currentStreak: 21
    }
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem("EcoFier")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const mockUser = mockUsers[email.toLowerCase()]
    if (mockUser && mockUser.password === password) {
      setUser(mockUser.user)
      localStorage.setItem("EcoFier", JSON.stringify(mockUser.user))
      return true
    }
    return false
  }

  const register = async (name: string, email: string, password: string, ageGroup: AgeGroup): Promise<boolean> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      ageGroup,
      level: 1,
      xp: 0,
      coins: 50,
      coursesCompleted: 0,
      currentStreak: 0
    }
    
    setUser(newUser)
    localStorage.setItem("EcoFier", JSON.stringify(newUser))
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("EcoFier")
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
