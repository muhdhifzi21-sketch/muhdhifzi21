"use client"

import { useState } from "react"
import { SplashScreen } from "@/components/splash-screen"
import { CategoryScreen } from "@/components/category-screen"
import { NumbersScreen } from "@/components/numbers-screen"
import { phrasesData } from "@/lib/translations"
import { ContactVolunteer } from "@/components/contact-volunteer"

type Screen = "splash" | "greeting" | "food" | "transport" | "campus" | "emergency" | "numbers" | "contact"

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash")

  if (currentScreen === "splash") {
    return <SplashScreen onStart={() => setCurrentScreen("greeting")} />
  }

  if (currentScreen === "greeting") {
    return (
      <CategoryScreen
        category="greetings"
        onNavigate={(screen) => setCurrentScreen(screen as Screen)}
        subcategories={phrasesData.greetings}
      />
    )
  }

  if (currentScreen === "food") {
    return (
      <CategoryScreen
        category="food"
        onNavigate={(screen) => setCurrentScreen(screen as Screen)}
        subcategories={phrasesData.food}
      />
    )
  }

  if (currentScreen === "transport") {
    return (
      <CategoryScreen
        category="transport"
        onNavigate={(screen) => setCurrentScreen(screen as Screen)}
        subcategories={phrasesData.transport}
      />
    )
  }

  if (currentScreen === "campus") {
    return (
      <CategoryScreen
        category="campus"
        onNavigate={(screen) => setCurrentScreen(screen as Screen)}
        subcategories={phrasesData.campus}
      />
    )
  }

  if (currentScreen === "emergency") {
    return (
      <CategoryScreen
        category="emergency"
        onNavigate={(screen) => setCurrentScreen(screen as Screen)}
        subcategories={phrasesData.emergency}
      />
    )
  }

  if (currentScreen === "numbers") {
    return <NumbersScreen onNavigate={(screen) => setCurrentScreen(screen as Screen)} />
  }

  if (currentScreen === "contact") {
    return <ContactVolunteer onBack={() => setCurrentScreen("emergency")} />
  }

  return null
}
