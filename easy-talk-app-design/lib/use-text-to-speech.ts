"use client"

import { useCallback } from "react"

export function useTextToSpeech() {
  const speak = useCallback((text: string, lang: string) => {
    // Check if speech synthesis is available
    if (typeof window === "undefined" || !window.speechSynthesis) {
      console.log("[v0] Speech synthesis not available")
      return
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel()

    // Create utterance
    const utterance = new SpeechSynthesisUtterance(text)

    // Map language codes to speech synthesis language codes
    const langMap: Record<string, string> = {
      en: "en-US",
      ms: "ms-MY", // Malay
      zh: "zh-CN", // Chinese (Simplified)
    }

    utterance.lang = langMap[lang] || "en-US"
    utterance.rate = 0.9 // Slightly slower for better clarity
    utterance.pitch = 1.0
    utterance.volume = 1.0

    // Speak the text
    window.speechSynthesis.speak(utterance)
  }, [])

  return { speak }
}
