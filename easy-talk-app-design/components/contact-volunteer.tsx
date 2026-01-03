"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, Phone } from "lucide-react"
import { useApp } from "@/lib/app-context"
import { translations } from "@/lib/translations"

interface ContactVolunteerProps {
  onBack: () => void
}

export function ContactVolunteer({ onBack }: ContactVolunteerProps) {
  const { getSourceLanguage } = useApp()
  const lang = getSourceLanguage()
  const t = translations[lang]

  const handleOpenWhatsApp = () => {
    // Replace with actual WhatsApp number
    const phoneNumber = "60123456789" // Example Malaysian number
    const message = encodeURIComponent("Hello, I need help with EasyTalk app")
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#60a5fa] via-[#93c5fd] to-[#dbeafe] dark:from-[#1e40af] dark:via-[#1e3a8a] dark:to-[#1e293b] flex flex-col">
      {/* Header */}
      <div className="bg-[#3b82f6] dark:bg-[#1e40af] p-4">
        <Button size="icon" variant="ghost" onClick={onBack} className="text-white hover:bg-white/20">
          <ChevronLeft className="w-6 h-6" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="max-w-md space-y-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{t.contactVolunteer}</h1>

          <p className="text-gray-700 dark:text-gray-200 text-base leading-relaxed">{t.contactDescription}</p>

          <Button
            onClick={handleOpenWhatsApp}
            className="bg-[#25D366] hover:bg-[#20BA5A] text-white px-8 py-6 text-lg rounded-full shadow-lg"
            size="lg"
          >
            <Phone className="w-5 h-5 mr-2" />
            {t.openWhatsApp}
          </Button>

          <p className="text-xs text-gray-600 dark:text-gray-300 mt-8 px-4 leading-relaxed">{t.contactNote}</p>
        </div>
      </div>
    </div>
  )
}
