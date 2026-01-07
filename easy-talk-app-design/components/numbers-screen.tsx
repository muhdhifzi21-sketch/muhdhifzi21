"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Volume2, ChevronLeft } from "lucide-react"
import { NavigationBar } from "@/components/navigation-bar"
import { useApp } from "@/lib/app-context"
import { translations, numberData } from "@/lib/translations"
import { LanguageSelector } from "@/components/language-selector"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"
import { playAudioByKey } from "@/lib/audio-player" // Import the audio player

interface NumbersScreenProps {
  onNavigate: (screen: string) => void
}

export function NumbersScreen({ onNavigate }: NumbersScreenProps) {
  const { getSourceLanguage, getTargetLanguage } = useApp()
  const [activeNumberIndex, setActiveNumberIndex] = useState<number | null>(null)

  const sourceLang = getSourceLanguage()
  const targetLang = getTargetLanguage()
  const t = translations[sourceLang]

  const handlePlayNumber = (number: any, index: number) => {
    // 1. Trigger visual feedback logic from PhraseCard
    setActiveNumberIndex(index)
    
    // 2. Play the numeric .mp3 file (e.g., "1.mp3")
    // We use String(number.num) because playAudioByKey expects a string key
    playAudioByKey(targetLang, String(number.num))

    // 3. Reset visual state after 2 seconds to match PhraseCard
    setTimeout(() => {
      setActiveNumberIndex(null)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-[#60a5fa] dark:bg-[#1e40af] p-4 flex items-center gap-3 safe-top">
        <Button
          size="icon"
          variant="ghost"
          onClick={() => onNavigate("splash")}
          className="text-white hover:bg-white/20"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-white">{t.numbers}</h1>
        </div>
        <div className="flex gap-2">
          <LanguageSelector />
          <ThemeToggle />
        </div>
      </div>

      {/* Content: Vertical List with PhraseCard Logic */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="grid grid-cols-1 gap-3 max-w-2xl mx-auto">
          {numberData.map((number, index) => {
            const isPlaying = activeNumberIndex === index

            return (
              <Card
                key={index}
                onClick={() => handlePlayNumber(number, index)}
                className={cn(
                  "p-4 flex items-center gap-3 cursor-pointer transition-all duration-300 border-none",
                  // CSS Logic from PhraseCard
                  isPlaying
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 scale-[0.98]"
                    : "bg-blue-100 text-foreground dark:bg-blue-900/30 hover:shadow-md"
                )}
              >
                {/* Left Side: Number Icon */}
                <div className={cn(
                  "text-3xl font-bold w-12 text-center flex-shrink-0 transition-colors",
                  isPlaying ? "text-white dark:text-slate-900" : "text-blue-600 dark:text-blue-400"
                )}>
                  {number.num}
                </div>

                {/* Center: Translations */}
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    "text-sm font-medium truncate",
                    isPlaying ? "text-white dark:text-slate-900" : "text-foreground"
                  )}>
                    {number[sourceLang]}
                  </p>
                  <p className={cn(
                    "text-xs truncate",
                    isPlaying ? "text-white/80 dark:text-slate-700" : "text-muted-foreground"
                  )}>
                    {number[targetLang]}
                  </p>
                </div>

                {/* Right Side: Volume Icon */}
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className={cn(
                    "flex-shrink-0",
                    isPlaying ? "text-white dark:text-slate-900" : "text-blue-500"
                  )}
                >
                  <Volume2 className="w-5 h-5" />
                </Button>
              </Card>
            )
          })}
        </div>
      </div>

      <NavigationBar currentTab="greeting" onNavigate={onNavigate} />
    </div>
  )
}