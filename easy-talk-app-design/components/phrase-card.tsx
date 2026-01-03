"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Volume2 } from "lucide-react"
import { useApp } from "@/lib/app-context"
import { useTextToSpeech } from "@/lib/use-text-to-speech"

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

  const sourceLang = getSourceLanguage()
  const targetLang = getTargetLanguage()

  const sourceText = phrase[sourceLang]
  const targetText = phrase[targetLang]

  const playAudio = () => {
    // Speak the target language phrase (the translation)
    speak(targetText, targetLang)
  }

  return (
    <Card className="bg-blue-100 dark:bg-blue-900/30 border-none p-4 flex items-center gap-3 hover:shadow-md transition-shadow">
      <div className="text-3xl flex-shrink-0">{phrase.icon}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{sourceText}</p>
        <p className="text-xs text-muted-foreground truncate">{targetText}</p>
      </div>
      <Button size="icon" variant="ghost" onClick={playAudio} className="flex-shrink-0">
        <Volume2 className="w-5 h-5" />
      </Button>
    </Card>
  )
}
