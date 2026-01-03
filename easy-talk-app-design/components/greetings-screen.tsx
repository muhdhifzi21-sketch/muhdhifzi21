"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Volume2, Languages, Moon, Sun } from "lucide-react"
import { NavigationBar } from "@/components/navigation-bar"
import { useApp } from "@/lib/app-context"
import { translations } from "@/lib/translations"

interface GreetingsScreenProps {
  onNavigate: (screen: string) => void
}

const greetings = [
  { key: "hello", icon: "👋" },
  { key: "goodMorning", icon: "☀️" },
  { key: "goodEvening", icon: "🌙" },
  { key: "goodNight", icon: "🌛" },
  { key: "goodbye", icon: "👋" },
  { key: "seeYouLater", icon: "👋" },
]

const politeExpressions = [
  { key: "thankYou", icon: "🙏" },
  { key: "youreWelcome", icon: "😊" },
  { key: "niceToMeet", icon: "🤝" },
]

const socialPhrases = [
  { key: "myNameIs", icon: "👤" },
  { key: "whereFrom", icon: "🌍" },
  { key: "imFrom", icon: "🗺️" },
  { key: "canYouHelp", icon: "🙋" },
]

export function GreetingsScreen({ onNavigate }: GreetingsScreenProps) {
  const [activeTab, setActiveTab] = useState<"basic" | "polite" | "social">("basic")
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const { language, setLanguage, theme, toggleTheme } = useApp()
  const t = translations[language]

  const playSound = () => {
    // Simulate audio playback
    if (audioRef.current) {
      audioRef.current.play()
    }
  }

  const phrases = activeTab === "basic" ? greetings : activeTab === "polite" ? politeExpressions : socialPhrases

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="px-4 py-1 bg-primary-foreground/20 rounded-full text-sm font-medium">
            {language === "en" ? "ENG → MALAY" : "中文 → 马来语"}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-primary-foreground"
            onClick={() => setLanguage(language === "en" ? "zh" : "en")}
          >
            <Languages className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-primary-foreground" onClick={toggleTheme}>
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </Button>
          <Button variant="ghost" size="icon" className="text-primary-foreground">
            <Volume2 className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-card border-b flex gap-2 p-4 overflow-x-auto">
        <Button
          variant={activeTab === "basic" ? "default" : "outline"}
          onClick={() => setActiveTab("basic")}
          className="rounded-full"
        >
          {t.basicGreetings}
        </Button>
        <Button
          variant={activeTab === "polite" ? "default" : "outline"}
          onClick={() => setActiveTab("polite")}
          className="rounded-full"
        >
          {t.politeExpressions}
        </Button>
        <Button
          variant={activeTab === "social" ? "default" : "outline"}
          onClick={() => setActiveTab("social")}
          className="rounded-full"
        >
          {t.social}
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3 max-w-2xl mx-auto">
          {phrases.map((phrase, index) => {
            const phraseData = t.phrases[phrase.key as keyof typeof t.phrases]
            return (
              <Card
                key={index}
                className="p-4 flex flex-col items-center justify-center gap-3 cursor-pointer hover:shadow-lg transition-shadow bg-card"
                onClick={playSound}
              >
                <div className="text-4xl">{phrase.icon}</div>
                <div className="text-center">
                  <p className="text-sm font-medium text-foreground">{phraseData.english}</p>
                  <p className="text-xs text-muted-foreground mt-1">{phraseData.malay}</p>
                </div>
                <Button variant="ghost" size="icon" className="mt-1">
                  <Volume2 className="w-4 h-4" />
                </Button>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Navigation */}
      <NavigationBar currentTab="greeting" onNavigate={onNavigate} />

      {/* Hidden audio element */}
      <audio ref={audioRef} src="/audio/sample.mp3" />
    </div>
  )
}
