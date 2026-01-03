"use client"

import { useApp } from "@/lib/app-context"
import { Moon, Sun } from "lucide-react"

export function ThemeToggle() {
  const { theme, toggleTheme } = useApp()

  return (
    <button
      onClick={toggleTheme}
      className="relative w-16 h-8 rounded-full bg-white/20 backdrop-blur-sm transition-colors duration-300 hover:bg-white/30"
      aria-label="Toggle theme"
    >
      <div
        className={`absolute top-1 ${
          theme === "light" ? "left-1" : "left-9"
        } w-6 h-6 rounded-full bg-white shadow-md transition-all duration-300 flex items-center justify-center`}
      >
        {theme === "light" ? <Sun className="w-4 h-4 text-yellow-500" /> : <Moon className="w-4 h-4 text-blue-900" />}
      </div>
    </button>
  )
}
