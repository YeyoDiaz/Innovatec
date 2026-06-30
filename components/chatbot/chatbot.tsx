"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  MessageCircle, 
  X, 
  Send, 
  Minimize2,
  Sparkles,
  HelpCircle,
  Phone,
  Mail
} from "lucide-react"
import { AgeGroup } from "@/lib/auth-context"
import { 
  chatbotConfig, 
  faqsByAgeGroup, 
  findAnswer, 
  defaultResponses,
  supportContacts,
  ChatMessage
} from "@/lib/chatbot-data"
import { Button } from "@/components/ui/button"

interface ChatbotProps {
  ageGroup: AgeGroup
}

export default function Chatbot({ ageGroup }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [showQuickQuestions, setShowQuickQuestions] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  
  const config = chatbotConfig[ageGroup]
  const faqs = faqsByAgeGroup[ageGroup]
  const support = supportContacts[ageGroup]

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && !isMinimized) {
      inputRef.current?.focus()
    }
  }, [isOpen, isMinimized])

  // Add greeting message when chat opens
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{
        id: "greeting",
        role: "assistant",
        content: config.greeting,
        timestamp: new Date()
      }])
    }
  }, [isOpen, config.greeting, messages.length])

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim()
    if (!messageText) return

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: messageText,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])
    setInput("")
    setShowQuickQuestions(false)
    setIsTyping(true)

    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700))

    // Find answer
    const answer = findAnswer(messageText, ageGroup)
    const responseContent = answer || defaultResponses[ageGroup]

    const assistantMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: responseContent,
      timestamp: new Date()
    }
    
    setMessages(prev => [...prev, assistantMessage])
    setIsTyping(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  // Styles based on age group
  const styles = getStyles(ageGroup)

  return (
    <>
      {/* Chat Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center ${styles.buttonBg} ${styles.buttonHover} transition-colors`}
          >
            {ageGroup === "kids" ? (
              <span className="text-3xl">{config.avatar}</span>
            ) : (
              <MessageCircle className={`w-7 h-7 ${styles.buttonIcon}`} />
            )}
            {/* Notification badge */}
            <motion.div
              className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-xs text-white font-bold">1</span>
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              height: isMinimized ? "auto" : (ageGroup === "kids" ? 520 : 480)
            }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={`fixed bottom-6 right-6 z-50 w-[360px] rounded-2xl shadow-2xl overflow-hidden flex flex-col ${styles.windowBg}`}
          >
            {/* Header */}
            <div className={`p-4 flex items-center justify-between ${styles.headerBg}`}>
              <div className="flex items-center gap-3">
                <motion.div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${styles.avatarBg}`}
                  animate={ageGroup === "kids" ? { rotate: [0, 10, -10, 0] } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {config.avatar}
                </motion.div>
                <div>
                  <h3 className={`font-bold ${styles.headerText}`}>{config.name}</h3>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className={`text-xs ${styles.headerSubtext}`}>En línea</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className={styles.headerButton}
                  onClick={() => setIsMinimized(!isMinimized)}
                >
                  <Minimize2 className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className={styles.headerButton}
                  onClick={() => {
                    setIsOpen(false)
                    setMessages([])
                    setShowQuickQuestions(true)
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages Area */}
                <div className={`flex-1 overflow-y-auto p-4 space-y-4 ${styles.messagesBg}`}>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      {message.role === "assistant" && (
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm mr-2 shrink-0 ${styles.avatarBg}`}>
                          {config.avatar}
                        </div>
                      )}
                      <div className={`max-w-[75%] p-3 rounded-2xl ${
                        message.role === "user" 
                          ? styles.userBubble
                          : styles.assistantBubble
                      }`}>
                        <p className={`text-sm whitespace-pre-line ${
                          message.role === "user" ? styles.userText : styles.assistantText
                        }`}>
                          {message.content}
                        </p>
                      </div>
                    </motion.div>
                  ))}

                  {/* Typing indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${styles.avatarBg}`}>
                        {config.avatar}
                      </div>
                      <div className={`px-4 py-3 rounded-2xl ${styles.assistantBubble}`}>
                        <div className="flex gap-1">
                          {[0, 1, 2].map((i) => (
                            <motion.div
                              key={i}
                              className={`w-2 h-2 rounded-full ${styles.typingDot}`}
                              animate={{ y: [0, -5, 0] }}
                              transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Quick Questions */}
                  {showQuickQuestions && messages.length === 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="space-y-2"
                    >
                      <p className={`text-xs ${styles.quickQuestionsLabel} flex items-center gap-1`}>
                        <Sparkles className="w-3 h-3" />
                        Preguntas frecuentes
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {faqs.slice(0, 4).map((faq, i) => (
                          <motion.button
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 + i * 0.1 }}
                            onClick={() => handleSend(faq.question)}
                            className={`text-xs px-3 py-2 rounded-full transition-colors ${styles.quickQuestionButton}`}
                          >
                            {faq.question.length > 30 ? faq.question.slice(0, 30) + "..." : faq.question}
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Support Contact Bar */}
                <div className={`px-4 py-2 flex items-center justify-center gap-4 text-xs border-t ${styles.supportBar}`}>
                  <span className={styles.supportText}>
                    <HelpCircle className="w-3 h-3 inline mr-1" />
                    {ageGroup === "kids" ? "¿Necesitas ayuda?" : "Soporte"}
                  </span>
                  <a href={`mailto:${support.email}`} className={`flex items-center gap-1 ${styles.supportLink}`}>
                    <Mail className="w-3 h-3" />
                    {ageGroup === "adults" ? "Email" : support.email.split("@")[0]}
                  </a>
                  {support.whatsapp && (
                    <a href={`https://wa.me/${support.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-1 ${styles.supportLink}`}>
                      <Phone className="w-3 h-3" />
                      WhatsApp
                    </a>
                  )}
                </div>

                {/* Input Area */}
                <div className={`p-4 border-t ${styles.inputArea}`}>
                  <div className={`flex items-center gap-2 rounded-full px-4 py-2 ${styles.inputWrapper}`}>
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder={ageGroup === "kids" ? "Escribe tu pregunta..." : "Escribe un mensaje..."}
                      className={`flex-1 bg-transparent outline-none text-sm ${styles.inputText}`}
                    />
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleSend()}
                      disabled={!input.trim() || isTyping}
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors disabled:opacity-50 ${styles.sendButton}`}
                    >
                      <Send className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// Styles configuration for each age group
function getStyles(ageGroup: AgeGroup) {
  switch (ageGroup) {
    case "kids":
      return {
        // Button
        buttonBg: "bg-gradient-to-br from-amber-400 to-orange-500",
        buttonHover: "hover:from-amber-500 hover:to-orange-600",
        buttonIcon: "text-white",
        // Window
        windowBg: "bg-white",
        // Header
        headerBg: "bg-gradient-to-r from-amber-400 via-orange-400 to-pink-400",
        headerText: "text-white",
        headerSubtext: "text-white/80",
        headerButton: "text-white/80 hover:text-white hover:bg-white/20",
        avatarBg: "bg-white/20",
        // Messages
        messagesBg: "bg-gradient-to-b from-amber-50/50 to-pink-50/50",
        userBubble: "bg-gradient-to-r from-amber-400 to-orange-500 rounded-br-sm",
        assistantBubble: "bg-white border border-amber-200 rounded-bl-sm shadow-sm",
        userText: "text-white",
        assistantText: "text-slate-700",
        typingDot: "bg-amber-400",
        // Quick questions
        quickQuestionsLabel: "text-amber-600",
        quickQuestionButton: "bg-amber-100 text-amber-700 hover:bg-amber-200 border border-amber-200",
        // Support
        supportBar: "bg-amber-50 border-amber-100",
        supportText: "text-amber-600",
        supportLink: "text-amber-700 hover:text-amber-800 font-medium",
        // Input
        inputArea: "bg-white border-amber-100",
        inputWrapper: "bg-amber-50 border border-amber-200",
        inputText: "text-slate-700 placeholder:text-amber-400",
        sendButton: "bg-gradient-to-r from-amber-400 to-orange-500 text-white"
      }
    case "teens":
      return {
        // Button
        buttonBg: "bg-gradient-to-br from-cyan-500 to-blue-600",
        buttonHover: "hover:from-cyan-600 hover:to-blue-700",
        buttonIcon: "text-white",
        // Window
        windowBg: "bg-slate-900",
        // Header
        headerBg: "bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700",
        headerText: "text-white",
        headerSubtext: "text-slate-400",
        headerButton: "text-slate-400 hover:text-white hover:bg-slate-700",
        avatarBg: "bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30",
        // Messages
        messagesBg: "bg-slate-900",
        userBubble: "bg-gradient-to-r from-cyan-500 to-blue-600 rounded-br-sm",
        assistantBubble: "bg-slate-800 border border-slate-700 rounded-bl-sm",
        userText: "text-white",
        assistantText: "text-slate-200",
        typingDot: "bg-cyan-400",
        // Quick questions
        quickQuestionsLabel: "text-cyan-400",
        quickQuestionButton: "bg-slate-800 text-cyan-400 hover:bg-slate-700 border border-slate-700",
        // Support
        supportBar: "bg-slate-800/50 border-slate-700",
        supportText: "text-slate-400",
        supportLink: "text-cyan-400 hover:text-cyan-300 font-medium",
        // Input
        inputArea: "bg-slate-900 border-slate-700",
        inputWrapper: "bg-slate-800 border border-slate-700",
        inputText: "text-white placeholder:text-slate-500",
        sendButton: "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
      }
    case "adults":
    default:
      return {
        // Button
        buttonBg: "bg-emerald-600",
        buttonHover: "hover:bg-emerald-700",
        buttonIcon: "text-white",
        // Window
        windowBg: "bg-white",
        // Header
        headerBg: "bg-emerald-600",
        headerText: "text-white",
        headerSubtext: "text-emerald-100",
        headerButton: "text-white/80 hover:text-white hover:bg-emerald-700",
        avatarBg: "bg-emerald-700",
        // Messages
        messagesBg: "bg-slate-50",
        userBubble: "bg-emerald-600 rounded-br-sm",
        assistantBubble: "bg-white border border-slate-200 rounded-bl-sm shadow-sm",
        userText: "text-white",
        assistantText: "text-slate-700",
        typingDot: "bg-emerald-500",
        // Quick questions
        quickQuestionsLabel: "text-slate-500",
        quickQuestionButton: "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200",
        // Support
        supportBar: "bg-slate-50 border-slate-200",
        supportText: "text-slate-500",
        supportLink: "text-emerald-600 hover:text-emerald-700 font-medium",
        // Input
        inputArea: "bg-white border-slate-200",
        inputWrapper: "bg-slate-100 border border-slate-200",
        inputText: "text-slate-700 placeholder:text-slate-400",
        sendButton: "bg-emerald-600 text-white hover:bg-emerald-700"
      }
  }
}
