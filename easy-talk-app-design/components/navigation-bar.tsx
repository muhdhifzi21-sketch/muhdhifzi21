"use client"

import { Home, UtensilsCrossed, Bus, School, AlertTriangle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useApp } from "@/lib/app-context"
import { translations } from "@/lib/translations"

interface NavigationBarProps {
  currentTab: string
  onNavigate: (screen: string) => void
}

export function NavigationBar({ currentTab, onNavigate }: NavigationBarProps) {
  const { getSourceLanguage } = useApp()
  const sourceLang = getSourceLanguage()
  const t = translations[sourceLang]

  const tabs = [
    { id: "greeting", label: t.greeting, icon: Home },
    { id: "food", label: t.food, icon: UtensilsCrossed },
    { id: "transport", label: t.transport, icon: Bus },
    { id: "campus", label: t.campus, icon: School },
    { id: "emergency", label: t.emergency, icon: AlertTriangle },
    { id: "contact", label: t.contact, icon: Phone },
  ]

  return (
    <div className="border-t bg-card p-2 flex justify-around items-center">
      {tabs.map((tab) => {
        const Icon = tab.icon
        return (
          <Button
            key={tab.id}
            variant="ghost"
            size="sm"
            className={`flex flex-col items-center gap-1 h-auto py-2 ${
              currentTab === tab.id ? "text-primary" : "text-muted-foreground"
            }`}
            onClick={() => onNavigate(tab.id)}
          >
            <Icon className="w-5 h-5" />
            <span className="text-xs">{tab.label}</span>
          </Button>
        )
      })}
    </div>
  )
}
