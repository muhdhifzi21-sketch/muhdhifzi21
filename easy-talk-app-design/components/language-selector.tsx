"use client"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useApp, type LanguagePair } from "@/lib/app-context"
import { translations } from "@/lib/translations"
import { ChevronDown, Languages } from "lucide-react"

export function LanguageSelector() {
  const { languagePair, setLanguagePair, getSourceLanguage } = useApp()
  const sourceLang = getSourceLanguage()
  const t = translations[sourceLang]

  const languagePairs: LanguagePair[] = ["en-ms", "en-zh", "zh-ms", "zh-en"]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" className="bg-white/20 hover:bg-white/30 text-foreground backdrop-blur-sm gap-2">
          <Languages className="w-4 h-4" />
          <span className="font-semibold">{t.languagePairs[languagePair]}</span>
          <ChevronDown className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {languagePairs.map((pair) => (
          <DropdownMenuItem
            key={pair}
            onClick={() => setLanguagePair(pair)}
            className={languagePair === pair ? "bg-accent" : ""}
          >
            {t.languagePairs[pair]}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
