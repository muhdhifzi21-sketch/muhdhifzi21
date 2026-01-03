"use client"

import { Button } from "@/components/ui/button"
import { useApp } from "@/lib/app-context"
import { translations } from "@/lib/translations"

interface SplashScreenProps {
  onStart: () => void
}

export function SplashScreen({ onStart }: SplashScreenProps) {
  const { getSourceLanguage } = useApp()
  const sourceLang = getSourceLanguage()
  const t = translations[sourceLang]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#60a5fa] via-[#7dd3fc] to-[#93c5fd] dark:from-[#1e3a8a] dark:via-[#1e40af] dark:to-[#3b82f6] flex flex-col items-center justify-between p-8 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-[#fbbf24] dark:bg-[#f59e0b] opacity-80" />
      <div className="absolute top-40 right-8 w-40 h-40 rounded-full bg-[#fb923c] dark:bg-[#ea580c] opacity-80" />
      <div className="absolute bottom-1/3 left-12 w-48 h-48 rounded-full bg-[#f472b6] dark:bg-[#ec4899] opacity-60" />
      <div className="absolute bottom-1/4 right-16 w-56 h-56 rounded-full bg-[#34d399] dark:bg-[#10b981] opacity-70" />
      <div className="absolute bottom-20 left-1/3 w-44 h-44 rounded-full bg-[#1e293b] dark:bg-[#0f172a] opacity-80" />

      {/* Logo */}
      <div className="mt-8 z-10 flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#f472b6] to-[#fb923c] flex items-center justify-center">
          <div className="w-6 h-6 bg-white rounded-full" />
        </div>
        <h1 className="text-4xl font-bold text-[#1e293b] dark:text-white">{t.appTitle}</h1>
      </div>

      {/* Illustration */}
      <div className="flex-1 flex items-center justify-center z-10">
        <img
          src="/diverse-group-of-people-communicating-with-speech-.jpg"
          alt="People communicating"
          className="w-full max-w-md"
        />
      </div>

      {/* Content */}
      <div className="z-10 text-center space-y-6 mb-8">
        <h2 className="text-3xl font-bold text-[#1e293b] dark:text-white text-balance">{t.splashTitle}</h2>
        <p className="text-[#1e293b] dark:text-white/90 text-lg max-w-md mx-auto leading-relaxed">{t.splashSubtitle}</p>
        <Button
          onClick={onStart}
          size="lg"
          className="bg-white text-[#1e293b] hover:bg-gray-100 dark:bg-white dark:text-[#1e293b] dark:hover:bg-gray-200 font-bold text-lg px-8 py-6 rounded-full shadow-lg"
        >
          {t.getStarted}
        </Button>
      </div>
    </div>
  )
}
