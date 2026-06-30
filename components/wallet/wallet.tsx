"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useWallet, Transaction, TransactionType } from "@/lib/wallet-context"
import type { AgeGroup } from "@/lib/auth-context"
import {
  Eye,
  EyeOff,
  Plus,
  Send,
  Download,
  Receipt,
  X,
  ArrowUpRight,
  ArrowDownLeft,
  Wallet as WalletIcon,
  PiggyBank,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"

interface WalletProps {
  ageGroup: AgeGroup
}

type ActionType = "deposit" | "send" | "receive" | "payment"

interface Theme {
  title: string
  icon: React.ReactNode
  cardClass: string
  cardText: string
  accentBtn: string
  actionBtnBg: string
  actionIconColor: string
  modalAccent: string
  rounded: string
  currency: string
}

const themes: Record<AgeGroup, Theme> = {
  kids: {
    title: "Mi Alcancía",
    icon: <PiggyBank className="w-6 h-6" />,
    cardClass: "bg-gradient-to-br from-amber-400 via-orange-400 to-pink-400",
    cardText: "text-white",
    accentBtn: "bg-white text-orange-600 hover:bg-orange-50",
    actionBtnBg: "bg-white border-2 border-orange-200 hover:border-orange-400",
    actionIconColor: "text-orange-500",
    modalAccent: "from-amber-400 to-pink-400",
    rounded: "rounded-3xl",
    currency: "$",
  },
  teens: {
    title: "Mi Billetera",
    icon: <WalletIcon className="w-6 h-6" />,
    cardClass: "bg-gradient-to-br from-cyan-500 to-blue-600",
    cardText: "text-white",
    accentBtn: "bg-white text-blue-600 hover:bg-blue-50",
    actionBtnBg: "bg-slate-800/60 border border-slate-700 hover:border-cyan-500",
    actionIconColor: "text-cyan-400",
    modalAccent: "from-cyan-500 to-blue-600",
    rounded: "rounded-2xl",
    currency: "$",
  },
  adults: {
    title: "Mi Cuenta",
    icon: <WalletIcon className="w-6 h-6" />,
    cardClass: "bg-gradient-to-br from-emerald-600 to-teal-700",
    cardText: "text-white",
    accentBtn: "bg-white text-emerald-700 hover:bg-emerald-50",
    actionBtnBg: "bg-white border border-slate-200 hover:border-emerald-300 shadow-sm",
    actionIconColor: "text-emerald-600",
    modalAccent: "from-emerald-600 to-teal-700",
    rounded: "rounded-xl",
    currency: "$",
  },
}

const actionLabels: Record<AgeGroup, Record<ActionType, string>> = {
  kids: { deposit: "Guardar", send: "Regalar", receive: "Recibir", payment: "Comprar" },
  teens: { deposit: "Ingresar", send: "Enviar", receive: "Cobrar", payment: "Pagar" },
  adults: { deposit: "Ingresar", send: "Transferir", receive: "Cobrar", payment: "Pagar servicios" },
}

const txMeta: Record<TransactionType, { icon: React.ReactNode; color: string; bg: string }> = {
  deposit: { icon: <ArrowDownLeft className="w-4 h-4" />, color: "text-emerald-600", bg: "bg-emerald-100" },
  receive: { icon: <ArrowDownLeft className="w-4 h-4" />, color: "text-emerald-600", bg: "bg-emerald-100" },
  send: { icon: <ArrowUpRight className="w-4 h-4" />, color: "text-rose-600", bg: "bg-rose-100" },
  payment: { icon: <Receipt className="w-4 h-4" />, color: "text-rose-600", bg: "bg-rose-100" },
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString("es-ES", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
}

export default function Wallet({ ageGroup }: WalletProps) {
  const { balance, transactions, showBalance, toggleShowBalance, deposit, send, receive, payService } = useWallet()
  const theme = themes[ageGroup]
  const labels = actionLabels[ageGroup]

  const [activeAction, setActiveAction] = useState<ActionType | null>(null)
  const [showAllActivity, setShowAllActivity] = useState(false)

  const visibleTransactions = showAllActivity ? transactions : transactions.slice(0, 4)

  const formatMoney = (value: number) =>
    `${theme.currency}${Math.abs(value).toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

  const isDark = ageGroup === "teens"

  return (
    <>
      <section className={isDark ? "text-white" : ""}>
        {/* Balance Card */}
        <div className={`${theme.cardClass} ${theme.cardText} ${theme.rounded} p-6 shadow-lg relative overflow-hidden`}>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-28 h-28 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/4" />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  {theme.icon}
                </div>
                <span className="font-semibold text-lg">{theme.title}</span>
              </div>
              <button
                onClick={toggleShowBalance}
                className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
                aria-label={showBalance ? "Ocultar saldo" : "Mostrar saldo"}
              >
                {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
              </button>
            </div>

            <p className="text-sm opacity-80 mb-1">Dinero disponible</p>
            <div className="flex items-baseline gap-1 min-h-[3rem]">
              <AnimatePresence mode="wait">
                {showBalance ? (
                  <motion.span
                    key="balance"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="text-4xl font-bold tracking-tight"
                  >
                    {formatMoney(balance)}
                  </motion.span>
                ) : (
                  <motion.span
                    key="hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-4xl font-bold tracking-widest"
                  >
                    {theme.currency} • • • • •
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-4 gap-3 mt-4">
          {(["deposit", "send", "receive", "payment"] as ActionType[]).map((action) => {
            const icons: Record<ActionType, React.ReactNode> = {
              deposit: <Plus className="w-5 h-5" />,
              send: <Send className="w-5 h-5" />,
              receive: <Download className="w-5 h-5" />,
              payment: <Receipt className="w-5 h-5" />,
            }
            return (
              <motion.button
                key={action}
                onClick={() => setActiveAction(action)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className={`${theme.actionBtnBg} ${theme.rounded} p-3 flex flex-col items-center gap-2 transition-colors`}
              >
                <span className={theme.actionIconColor}>{icons[action]}</span>
                <span className={`text-xs font-medium ${isDark ? "text-slate-200" : "text-slate-700"}`}>
                  {labels[action]}
                </span>
              </motion.button>
            )
          })}
        </div>

        {/* Activity */}
        <div className={`mt-5 ${isDark ? "bg-slate-800/40 border border-slate-700" : "bg-white border border-slate-200"} ${theme.rounded} p-4`}>
          <div className="flex items-center justify-between mb-3">
            <h3 className={`font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>Movimientos</h3>
            {transactions.length > 4 && (
              <button
                onClick={() => setShowAllActivity((v) => !v)}
                className={`text-xs font-medium ${theme.actionIconColor}`}
              >
                {showAllActivity ? "Ver menos" : "Ver todos"}
              </button>
            )}
          </div>

          {transactions.length === 0 ? (
            <p className={`text-sm text-center py-6 ${isDark ? "text-slate-400" : "text-slate-400"}`}>
              Aún no tienes movimientos
            </p>
          ) : (
            <div className="space-y-1">
              {visibleTransactions.map((tx) => (
                <TransactionRow key={tx.id} tx={tx} isDark={isDark} formatMoney={formatMoney} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Operation Modal */}
      <AnimatePresence>
        {activeAction && (
          <ActionModal
            action={activeAction}
            label={labels[activeAction]}
            ageGroup={ageGroup}
            theme={theme}
            balance={balance}
            formatMoney={formatMoney}
            onClose={() => setActiveAction(null)}
            onConfirm={(amount, counterpart) => {
              if (activeAction === "deposit") deposit(amount, counterpart)
              if (activeAction === "send") return send(amount, counterpart)
              if (activeAction === "receive") receive(amount, counterpart)
              if (activeAction === "payment") return payService(amount, counterpart)
              return true
            }}
          />
        )}
      </AnimatePresence>
    </>
  )
}

function TransactionRow({
  tx,
  isDark,
  formatMoney,
}: {
  tx: Transaction
  isDark: boolean
  formatMoney: (v: number) => string
}) {
  const meta = txMeta[tx.type]
  const isPositive = tx.amount > 0
  return (
    <div className={`flex items-center gap-3 py-2 ${isDark ? "border-slate-700/50" : "border-slate-100"} border-b last:border-0`}>
      <div className={`w-9 h-9 rounded-full ${meta.bg} ${meta.color} flex items-center justify-center shrink-0`}>
        {meta.icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium truncate ${isDark ? "text-slate-100" : "text-slate-800"}`}>{tx.title}</p>
        <p className={`text-xs truncate ${isDark ? "text-slate-400" : "text-slate-400"}`}>
          {tx.counterpart} · {formatDate(tx.date)}
        </p>
      </div>
      <span className={`text-sm font-semibold shrink-0 ${isPositive ? "text-emerald-500" : isDark ? "text-slate-200" : "text-slate-700"}`}>
        {isPositive ? "+" : "-"}
        {formatMoney(tx.amount)}
      </span>
    </div>
  )
}

function ActionModal({
  action,
  label,
  ageGroup,
  theme,
  balance,
  formatMoney,
  onClose,
  onConfirm,
}: {
  action: ActionType
  label: string
  ageGroup: AgeGroup
  theme: Theme
  balance: number
  formatMoney: (v: number) => string
  onClose: () => void
  onConfirm: (amount: number, counterpart: string) => boolean | void
}) {
  const [amount, setAmount] = useState("")
  const [counterpart, setCounterpart] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const counterpartLabels: Record<ActionType, { label: string; placeholder: string }> = {
    deposit: { label: "¿De dónde proviene?", placeholder: "Ej: Banco, Mamá, Ahorros" },
    send: { label: "¿A quién se lo envías?", placeholder: "Nombre o usuario" },
    receive: { label: "¿Quién te paga?", placeholder: "Nombre o usuario" },
    payment: { label: "¿Qué servicio pagas?", placeholder: "Ej: Internet, Luz, Suscripción" },
  }

  const needsBalanceCheck = action === "send" || action === "payment"
  const isDark = ageGroup === "teens"

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    const value = Number.parseFloat(amount)
    if (!value || value <= 0) {
      setError("Ingresa un monto válido mayor a 0")
      return
    }
    if (!counterpart.trim()) {
      setError("Completa el campo requerido")
      return
    }
    if (needsBalanceCheck && value > balance) {
      setError("No tienes saldo suficiente")
      return
    }
    const result = onConfirm(value, counterpart.trim())
    if (result === false) {
      setError("No tienes saldo suficiente")
      return
    }
    setSuccess(true)
    setTimeout(onClose, 1400)
  }

  const quickAmounts = ageGroup === "kids" ? [5, 10, 20, 50] : ageGroup === "teens" ? [10, 25, 50, 100] : [50, 100, 500, 1000]

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className={`relative w-full sm:max-w-md ${isDark ? "bg-slate-900 text-white" : "bg-white text-slate-900"} ${theme.rounded} sm:rounded-3xl rounded-t-3xl shadow-2xl overflow-hidden`}
        initial={{ y: "100%", opacity: 0.5 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "100%", opacity: 0.5 }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
      >
        {/* Header */}
        <div className={`bg-gradient-to-r ${theme.modalAccent} text-white p-5 flex items-center justify-between`}>
          <h2 className="text-lg font-bold">{label}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30" aria-label="Cerrar">
            <X className="w-5 h-5" />
          </button>
        </div>

        {success ? (
          <motion.div
            className="p-8 flex flex-col items-center text-center gap-3"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold">¡Listo!</h3>
            <p className={`text-sm ${isDark ? "text-slate-300" : "text-slate-500"}`}>
              Operación de {formatMoney(Number.parseFloat(amount))} realizada con éxito.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                Monto
              </label>
              <div className="relative">
                <span className={`absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold ${isDark ? "text-slate-400" : "text-slate-400"}`}>
                  {theme.currency}
                </span>
                <input
                  type="number"
                  inputMode="decimal"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className={`w-full pl-10 pr-4 py-3 text-2xl font-bold rounded-xl border-2 outline-none transition-colors ${
                    isDark
                      ? "bg-slate-800 border-slate-700 focus:border-cyan-500 text-white"
                      : "bg-slate-50 border-slate-200 focus:border-emerald-400 text-slate-900"
                  }`}
                  autoFocus
                />
              </div>
              <div className="flex gap-2 mt-3">
                {quickAmounts.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setAmount(String(q))}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isDark
                        ? "bg-slate-800 text-slate-200 hover:bg-slate-700"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {theme.currency}
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={`block text-sm font-medium mb-2 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                {counterpartLabels[action].label}
              </label>
              <input
                type="text"
                value={counterpart}
                onChange={(e) => setCounterpart(e.target.value)}
                placeholder={counterpartLabels[action].placeholder}
                className={`w-full px-4 py-3 rounded-xl border-2 outline-none transition-colors ${
                  isDark
                    ? "bg-slate-800 border-slate-700 focus:border-cyan-500 text-white placeholder:text-slate-500"
                    : "bg-slate-50 border-slate-200 focus:border-emerald-400 text-slate-900 placeholder:text-slate-400"
                }`}
              />
            </div>

            {needsBalanceCheck && (
              <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                Saldo disponible: <span className="font-semibold">{formatMoney(balance)}</span>
              </p>
            )}

            {error && (
              <div className="flex items-center gap-2 text-sm text-rose-600 bg-rose-50 rounded-lg p-3">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              className={`w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r ${theme.modalAccent} shadow-lg hover:opacity-90 transition-opacity`}
            >
              Confirmar {label}
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  )
}
