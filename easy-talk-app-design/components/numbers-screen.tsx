"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Volume2, ChevronLeft } from "lucide-react"
import { NavigationBar } from "@/components/navigation-bar"
import { useApp } from "@/lib/app-context"
import { translations, numberData } from "@/lib/translations"
import { LanguageSelector } from "@/components/language-selector"
import { ThemeToggle } from "@/components/theme-toggle"

interface NumbersScreenProps {
  onNavigate: (screen: string) => void
}

export function NumbersScreen({ onNavigate }: NumbersScreenProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const { getSourceLanguage, getTargetLanguage } = useApp()
  const sourceLang = getSourceLanguage()
  const targetLang = getTargetLanguage()
  const t = translations[sourceLang]

  const playSound = () => {
    if (audioRef.current) {
      audioRef.current.play()
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-[#60a5fa] dark:bg-[#1e40af] p-4 flex items-center gap-3">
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

      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="grid grid-cols-3 gap-3 max-w-2xl mx-auto">
          {numberData.map((number, index) => (
            <Card
              key={index}
              className="aspect-square p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:shadow-lg transition-shadow bg-gradient-to-br from-[#60a5fa] to-[#3b82f6] dark:from-[#1e40af] dark:to-[#1e3a8a]"
              onClick={playSound}
            >
              <div className="text-4xl font-bold text-white">{number.num}</div>
              <div className="text-center">
                <p className="text-xs text-white font-medium">{number[sourceLang]}</p>
                <p className="text-xs text-white/90 mt-1">{number[targetLang]}</p>
              </div>
              <Button variant="ghost" size="icon" className="mt-1 text-white hover:bg-white/20">
                <Volume2 className="w-4 h-4" />
              </Button>
            </Card>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <NavigationBar currentTab="greeting" onNavigate={onNavigate} />

      <audio ref={audioRef} src="/audio/sample.mp3" />
    </div>
  )
}
