"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Volume2 } from "lucide-react"
import { useApp } from "@/lib/app-context"
import { useTextToSpeech } from "@/lib/use-text-to-speech"
import { cn } from "@/lib/utils"
import { playAudioByKey } from "@/lib/audio-player"

interface PhraseCardProps {
  phrase: {
    en: string
    ms: string
    zh: string
    icon: string
    audio: string
  }
}

export function PhraseCard({ phrase }: PhraseCardProps) {
  const { getSourceLanguage, getTargetLanguage } = useApp()
  const { speak } = useTextToSpeech()
  const [isPlaying, setIsPlaying] = useState(false) // State to track audio playing

  const sourceLang = getSourceLanguage()
  const targetLang = getTargetLanguage()

  const sourceText = phrase[sourceLang]
  const targetText = phrase[targetLang]

  const handlePlayAudio = () => {
    setIsPlaying(true) // Turn "on" the dark/light swap
    playAudioByKey(targetLang, phrase.audio)

    // Reset the style after a delay (e.g., 2 seconds for the phrase)
    setTimeout(() => {
      setIsPlaying(false)
    }, 2000)
  }

  return (
    <Card 
      onClick={handlePlayAudio}
      className={cn(
        "p-4 flex items-center gap-3 cursor-pointer transition-all duration-300 border-none",
        // Logic for the color swap:
        // If playing: Use Dark mode colors in Light mode, and Light mode colors in Dark mode
        isPlaying 
          ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 scale-[0.98]" 
          : "bg-blue-100 text-foreground dark:bg-blue-900/30 hover:shadow-md"
      )}
    >
      <div className="text-3xl flex-shrink-0">{phrase.icon}</div>
      <div className="flex-1 min-w-0">
        <p className={cn(
          "text-sm font-medium truncate",
          isPlaying ? "text-white dark:text-slate-900" : "text-foreground"
        )}>
          {sourceText}
        </p>
        <p className={cn(
          "text-xs truncate",
          isPlaying ? "text-white/80 dark:text-slate-700" : "text-muted-foreground"
        )}>
          {targetText}
        </p>
      </div>
      <Button 
        size="icon" 
        variant="ghost" 
        className={cn(
          "flex-shrink-0",
          isPlaying ? "text-white dark:text-slate-900" : ""
        )}
      >
        <Volume2 className="w-5 h-5" />
      </Button>
    </Card>
  )
}

