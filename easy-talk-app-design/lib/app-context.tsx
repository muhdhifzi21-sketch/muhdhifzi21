"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type LanguagePair = "en-ms" | "en-zh" | "zh-ms" | "zh-en"
type Theme = "light" | "dark"

interface AppContextType {
  languagePair: LanguagePair
  setLanguagePair: (pair: LanguagePair) => void
  theme: Theme
  toggleTheme: () => void
  // Helper to get source and target languages
  getSourceLanguage: () => "en" | "zh" | "ms"
  getTargetLanguage: () => "en" | "zh" | "ms"
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [languagePair, setLanguagePair] = useState<LanguagePair>("en-ms")
  const [theme, setTheme] = useState<Theme>("light")

  useEffect(() => {
    // Apply theme class to document
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"))
  }

  const getSourceLanguage = () => {
    return languagePair.split("-")[0] as "en" | "zh" | "ms"
  }

  const getTargetLanguage = () => {
    return languagePair.split("-")[1] as "en" | "zh" | "ms"
  }

  return (
    <AppContext.Provider
      value={{ languagePair, setLanguagePair, theme, toggleTheme, getSourceLanguage, getTargetLanguage }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}
