"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Volume2 } from "lucide-react"
import { NavigationBar } from "@/components/navigation-bar"
import { useApp } from "@/lib/app-context"
import { translations } from "@/lib/translations"
import { PhraseCard } from "@/components/phrase-card"
import { LanguageSelector } from "@/components/language-selector"
import { ThemeToggle } from "@/components/theme-toggle"
import { Card } from "@/components/ui/card"
import { useTextToSpeech } from "@/lib/use-text-to-speech"

interface CategoryScreenProps {
  category: "greetings" | "food" | "transport" | "campus" | "emergency"
  onNavigate: (screen: string) => void
  subcategories: Record<string, Array<any>>
}

export function CategoryScreen({ category, onNavigate, subcategories }: CategoryScreenProps) {
  const { getSourceLanguage, getTargetLanguage } = useApp()
  const { speak } = useTextToSpeech()
  const sourceLang = getSourceLanguage()
  const targetLang = getTargetLanguage()
  const t = translations[sourceLang]

  const tabs = Object.keys(subcategories || {})
  const [activeTab, setActiveTab] = useState(tabs[0] || "")

  const getTabLabel = (tabKey: string) => {
    // Try to get translation from the translations object
    const translationKey = tabKey as keyof typeof t
    if (t[translationKey]) {
      return t[translationKey] as string
    }
    // Fallback to formatted tab name
    return formatTabName(tabKey)
  }

  // Convert camelCase to Title Case
  const formatTabName = (name: string) => {
    return name
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase())
      .trim()
  }

  const currentPhrases = activeTab && subcategories[activeTab] ? subcategories[activeTab] : []

  const isNumbersTab = activeTab === "numbers"

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-[#60a5fa] dark:bg-[#1e40af] px-4 py-4 safe-top">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between gap-4">
          <LanguageSelector />
          <ThemeToggle />
        </div>
      </div>

      {/* Tabs navigation for subcategories */}
      {tabs.length > 1 && (
        <div className="bg-sky-100 dark:bg-slate-800 px-4 py-3 overflow-x-auto">
          <div className="flex gap-2 max-w-screen-xl mx-auto">
            {tabs.map((tab) => (
              <Button
                key={tab}
                variant={activeTab === tab ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveTab(tab)}
                className={
                  activeTab === tab
                    ? "bg-sky-600 text-white hover:bg-sky-700 dark:bg-sky-700 dark:hover:bg-sky-800 whitespace-nowrap"
                    : "bg-white hover:bg-sky-50 dark:bg-slate-700 dark:hover:bg-slate-600 whitespace-nowrap"
                }
              >
                {getTabLabel(tab)}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        {isNumbersTab ? (
          <div className="grid grid-cols-3 gap-3 max-w-2xl mx-auto">
            {currentPhrases.map((number, index) => (
              <Card
                key={index}
                className="aspect-square p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:shadow-lg transition-shadow bg-gradient-to-br from-[#60a5fa] to-[#3b82f6] dark:from-[#1e40af] dark:to-[#1e3a8a]"
              >
                <div className="text-4xl font-bold text-white">{number.num}</div>
                <div className="text-center">
                  <p className="text-xs text-white font-medium">{number[sourceLang]}</p>
                  <p className="text-xs text-white/90 mt-1">{number[targetLang]}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="mt-1 text-white hover:bg-white/20"
                  onClick={() => speak(number[targetLang], targetLang)}
                >
                  <Volume2 className="w-4 h-4" />
                </Button>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid gap-3 max-w-2xl mx-auto">
            {currentPhrases.map((phrase, index) => (
              <PhraseCard key={index} phrase={phrase} />
            ))}
          </div>
        )}
      </div>

      {/* Navigation */}
      <NavigationBar currentTab={category === "greetings" ? "greeting" : category} onNavigate={onNavigate} />
    </div>
  )
}
