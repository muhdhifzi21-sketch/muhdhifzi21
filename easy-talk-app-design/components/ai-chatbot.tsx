"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronLeft, Send, MessageCircle } from "lucide-react"
import { useApp } from "@/lib/app-context"

interface Message {
  id: string
  text: string
  sender: "user" | "bot"
  timestamp: Date
}

interface AIChatbotProps {
  onBack: () => void
}

export function AIChatbot({ onBack }: AIChatbotProps) {
  const { getSourceLanguage, getTargetLanguage, theme } = useApp()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! I'm here to help you translate phrases. Just type what you want to say!",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const sourceLang = getSourceLanguage()
  const targetLang = getTargetLanguage()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response with translation
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: `Translation: ${getTranslation(inputValue)}`,
        sender: "bot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 1000)
  }

  const getTranslation = (text: string): string => {
    // Simple mock translation - in real app, this would call an AI API
    const lowerText = text.toLowerCase()

    // Check for common phrases
    if (lowerText.includes("hello") || lowerText.includes("hi")) {
      if (targetLang === "ms") return "Halu"
      if (targetLang === "zh") return "你好"
    }
    if (lowerText.includes("thank")) {
      if (targetLang === "ms") return "Terima kasih"
      if (targetLang === "zh") return "谢谢"
    }
    if (lowerText.includes("help")) {
      if (targetLang === "ms") return "Tolong!"
      if (targetLang === "zh") return "救命！"
    }

    return `[This would be translated to ${targetLang.toUpperCase()}]`
  }

  return (
    <div
      className={`min-h-screen flex flex-col ${theme === "dark" ? "bg-gray-900" : "bg-gradient-to-b from-sky-100 to-sky-50"}`}
    >
      {/* Header */}
      <div className={`${theme === "dark" ? "bg-gray-800" : "bg-sky-500"} text-white p-4 shadow-md`}>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-white hover:bg-white/20">
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <div className="flex items-center gap-2">
            <div
              className={`w-10 h-10 rounded-full ${theme === "dark" ? "bg-gray-700" : "bg-white"} flex items-center justify-center`}
            >
              <MessageCircle className={`h-6 w-6 ${theme === "dark" ? "text-sky-400" : "text-sky-500"}`} />
            </div>
            <div>
              <h1 className="text-lg font-bold">AI Translation Assistant</h1>
              <p className="text-xs opacity-90">
                {sourceLang.toUpperCase()} → {targetLang.toUpperCase()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                message.sender === "user"
                  ? theme === "dark"
                    ? "bg-sky-600 text-white"
                    : "bg-sky-500 text-white"
                  : theme === "dark"
                    ? "bg-gray-800 text-white border border-gray-700"
                    : "bg-white text-gray-800 shadow-sm"
              }`}
            >
              <p className="text-sm leading-relaxed">{message.text}</p>
              <p
                className={`text-xs mt-1 ${message.sender === "user" ? "text-sky-100" : theme === "dark" ? "text-gray-400" : "text-gray-500"}`}
              >
                {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div
              className={`rounded-2xl px-4 py-3 ${theme === "dark" ? "bg-gray-800 border border-gray-700" : "bg-white shadow-sm"}`}
            >
              <div className="flex gap-1">
                <div
                  className={`w-2 h-2 ${theme === "dark" ? "bg-gray-500" : "bg-gray-400"} rounded-full animate-bounce`}
                  style={{ animationDelay: "0ms" }}
                />
                <div
                  className={`w-2 h-2 ${theme === "dark" ? "bg-gray-500" : "bg-gray-400"} rounded-full animate-bounce`}
                  style={{ animationDelay: "150ms" }}
                />
                <div
                  className={`w-2 h-2 ${theme === "dark" ? "bg-gray-500" : "bg-gray-400"} rounded-full animate-bounce`}
                  style={{ animationDelay: "300ms" }}
                />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div
        className={`p-4 ${theme === "dark" ? "bg-gray-800 border-t border-gray-700" : "bg-white border-t"} shadow-lg`}
      >
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Type your message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            className={`flex-1 ${
              theme === "dark" ? "bg-gray-700 border-gray-600 text-white placeholder:text-gray-400" : "bg-gray-50"
            }`}
          />
          <Button
            onClick={handleSend}
            size="icon"
            className={`${theme === "dark" ? "bg-sky-600 hover:bg-sky-700" : "bg-sky-500 hover:bg-sky-600"} text-white`}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
