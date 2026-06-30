"use client"

import { createContext, useContext, useState, useEffect, useRef, useCallback, ReactNode } from "react"
import { useAuth } from "@/lib/auth-context"

export type TransactionType = "deposit" | "send" | "receive" | "payment"

export interface Transaction {
  id: string
  type: TransactionType
  title: string
  counterpart?: string
  amount: number
  date: string
}

interface WalletData {
  balance: number
  transactions: Transaction[]
}

interface WalletContextType {
  balance: number
  transactions: Transaction[]
  showBalance: boolean
  toggleShowBalance: () => void
  deposit: (amount: number, source: string) => void
  send: (amount: number, recipient: string) => boolean
  receive: (amount: number, sender: string) => void
  payService: (amount: number, service: string) => boolean
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

// Default starting wallets per age group (demo data)
const defaultWalletByAge: Record<string, WalletData> = {
  kids: {
    balance: 45.5,
    transactions: [
      { id: "k1", type: "deposit", title: "Mesada de Mamá", counterpart: "Mamá", amount: 20, date: new Date(Date.now() - 86400000 * 2).toISOString() },
      { id: "k2", type: "payment", title: "Cromos de fútbol", counterpart: "Tienda", amount: -4.5, date: new Date(Date.now() - 86400000).toISOString() },
      { id: "k3", type: "deposit", title: "Premio por tarea", counterpart: "Papá", amount: 10, date: new Date(Date.now() - 3600000 * 5).toISOString() },
    ],
  },
  teens: {
    balance: 230.75,
    transactions: [
      { id: "t1", type: "deposit", title: "Recarga desde banco", counterpart: "Banco", amount: 100, date: new Date(Date.now() - 86400000 * 3).toISOString() },
      { id: "t2", type: "receive", title: "Pago por diseño", counterpart: "Lucía", amount: 50, date: new Date(Date.now() - 86400000 * 2).toISOString() },
      { id: "t3", type: "send", title: "Entradas cine", counterpart: "Mateo", amount: -25, date: new Date(Date.now() - 86400000).toISOString() },
      { id: "t4", type: "payment", title: "Suscripción música", counterpart: "MusicApp", amount: -9.99, date: new Date(Date.now() - 3600000 * 8).toISOString() },
    ],
  },
  adults: {
    balance: 1820.4,
    transactions: [
      { id: "a1", type: "deposit", title: "Transferencia recibida", counterpart: "Nómina", amount: 1500, date: new Date(Date.now() - 86400000 * 5).toISOString() },
      { id: "a2", type: "payment", title: "Factura de electricidad", counterpart: "EnergíaCo", amount: -85.6, date: new Date(Date.now() - 86400000 * 3).toISOString() },
      { id: "a3", type: "send", title: "Renta compartida", counterpart: "Ana", amount: -400, date: new Date(Date.now() - 86400000 * 2).toISOString() },
      { id: "a4", type: "receive", title: "Reembolso", counterpart: "TiendaOnline", amount: 45.99, date: new Date(Date.now() - 3600000 * 12).toISOString() },
    ],
  },
}

const emptyWallet: WalletData = { balance: 0, transactions: [] }

export function WalletProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [wallet, setWallet] = useState<WalletData>(emptyWallet)
  const [showBalance, setShowBalance] = useState(true)
  const loadedKeyRef = useRef<string | null>(null)

  const storageKey = user ? `EcoFi_wallet_${user.id}` : null

  // Load wallet from storage (or seed with defaults for the user's age group)
  useEffect(() => {
    if (!user || !storageKey) {
      setWallet(emptyWallet)
      loadedKeyRef.current = null
      return
    }
    const saved = localStorage.getItem(storageKey)
    if (saved) {
      setWallet(JSON.parse(saved))
    } else {
      const seed = defaultWalletByAge[user.ageGroup] || emptyWallet
      setWallet(seed)
      localStorage.setItem(storageKey, JSON.stringify(seed))
    }
    loadedKeyRef.current = storageKey

    const savedVisibility = localStorage.getItem("EcoFi_wallet_visibility")
    if (savedVisibility !== null) setShowBalance(savedVisibility === "true")
  }, [user, storageKey])

  // Persist wallet whenever it changes (only after the correct wallet has loaded)
  useEffect(() => {
    if (!storageKey || loadedKeyRef.current !== storageKey) return
    localStorage.setItem(storageKey, JSON.stringify(wallet))
  }, [wallet, storageKey])

  const addTransaction = useCallback((tx: Transaction, balanceDelta: number) => {
    setWallet((prev) => ({
      balance: Math.round((prev.balance + balanceDelta) * 100) / 100,
      transactions: [tx, ...prev.transactions],
    }))
  }, [])

  const toggleShowBalance = useCallback(() => {
    setShowBalance((prev) => {
      const next = !prev
      localStorage.setItem("EcoFi_wallet_visibility", String(next))
      return next
    })
  }, [])

  const deposit = useCallback(
    (amount: number, source: string) => {
      addTransaction(
        {
          id: Date.now().toString(),
          type: "deposit",
          title: "Dinero ingresado",
          counterpart: source,
          amount: Math.abs(amount),
          date: new Date().toISOString(),
        },
        Math.abs(amount)
      )
    },
    [addTransaction]
  )

  const send = useCallback(
    (amount: number, recipient: string): boolean => {
      const value = Math.abs(amount)
      if (value > wallet.balance) return false
      addTransaction(
        {
          id: Date.now().toString(),
          type: "send",
          title: "Dinero enviado",
          counterpart: recipient,
          amount: -value,
          date: new Date().toISOString(),
        },
        -value
      )
      return true
    },
    [addTransaction, wallet.balance]
  )

  const receive = useCallback(
    (amount: number, sender: string) => {
      addTransaction(
        {
          id: Date.now().toString(),
          type: "receive",
          title: "Dinero recibido",
          counterpart: sender,
          amount: Math.abs(amount),
          date: new Date().toISOString(),
        },
        Math.abs(amount)
      )
    },
    [addTransaction]
  )

  const payService = useCallback(
    (amount: number, service: string): boolean => {
      const value = Math.abs(amount)
      if (value > wallet.balance) return false
      addTransaction(
        {
          id: Date.now().toString(),
          type: "payment",
          title: "Pago de servicio",
          counterpart: service,
          amount: -value,
          date: new Date().toISOString(),
        },
        -value
      )
      return true
    },
    [addTransaction, wallet.balance]
  )

  return (
    <WalletContext.Provider
      value={{
        balance: wallet.balance,
        transactions: wallet.transactions,
        showBalance,
        toggleShowBalance,
        deposit,
        send,
        receive,
        payService,
      }}
    >
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider")
  }
  return context
}
