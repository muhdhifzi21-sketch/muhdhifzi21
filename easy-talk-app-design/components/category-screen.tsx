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
import { cn } from "@/lib/utils"
import { playAudioByKey } from "@/lib/audio-player"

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
  
  // Track which specific number is "playing" to show the color change
  const [activeNumberIndex, setActiveNumberIndex] = useState<number | null>(null)

  const getTabLabel = (tabKey: string) => {
    const translationKey = tabKey as keyof typeof t
    if (t[translationKey]) {
      return t[translationKey] as string
    }
    return formatTabName(tabKey)
  }

  const formatTabName = (name: string) => {
    return name
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase())
      .trim()
  }

  const currentPhrases = activeTab && subcategories[activeTab] ? subcategories[activeTab] : []
  const isNumbersTab = activeTab === "numbers"

  const handlePlayNumber = (number: any, index: number) => {
    // Logic Sync: Trigger the "isPlaying" state for the visual action
    setActiveNumberIndex(index)
    
    // Audio Sync: Play the numeric .mp3 file (e.g., "1.mp3")
    playAudioByKey(targetLang, String(number.num))

    // Logic Sync: Reset after exactly 2000ms to match PhraseCard behavior
    setTimeout(() => {
      setActiveNumberIndex(null)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-[#60a5fa] dark:bg-[#1e40af] px-4 py-4 safe-top">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between gap-4">
          <LanguageSelector />
          <ThemeToggle />
        </div>
      </div>

      {/* Tabs navigation */}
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

      {/* Content Area */}
      <div className="flex-1 overflow-auto p-4">
        {isNumbersTab ? (
          /* PREVIEW 3 COLUMN GRID with ACTION CSS */
          <div className="grid grid-cols-3 gap-3 max-w-2xl mx-auto">
            {currentPhrases.map((number, index) => {
              const isPlaying = activeNumberIndex === index

              return (
                <Card
                  key={index}
                  onClick={() => handlePlayNumber(number, index)}
                  className={cn(
                    "aspect-square p-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-300 border-none",
                    // Action Logic from PhraseCard:
                    // If playing: Invert theme (Dark in Light mode, Light in Dark mode)
                    isPlaying
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 scale-[0.95] shadow-inner"
                      : "bg-blue-100 text-foreground dark:bg-blue-900/30 hover:shadow-md"
                  )}
                >
                  {/* Number Value */}
                  <div className={cn(
                    "text-4xl font-bold transition-colors",
                    isPlaying ? "text-white dark:text-slate-900" : "text-blue-600 dark:text-blue-400"
                  )}>
                    {number.num}
                  </div>

                  {/* Translations stacked vertically for 3-column view */}
                  <div className="text-center">
                    <p className={cn(
                      "text-xs font-medium truncate transition-colors",
                      isPlaying ? "text-white dark:text-slate-900" : "text-foreground"
                    )}>
                      {number[sourceLang]}
                    </p>
                    <p className={cn(
                      "text-xs mt-1 truncate transition-colors",
                      isPlaying ? "text-white/80 dark:text-slate-700" : "text-muted-foreground"
                    )}>
                      {number[targetLang]}
                    </p>
                  </div>

                  {/* Volume Icon */}
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className={cn(
                      "mt-1 transition-colors",
                      isPlaying ? "text-white dark:text-slate-900" : "text-blue-500 hover:bg-blue-200/50"
                    )}
                  >
                    <Volume2 className="w-4 h-4" />
                  </Button>
                </Card>
              )
            })}
          </div>
        ) : (
          /* Standard Phrase Cards */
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