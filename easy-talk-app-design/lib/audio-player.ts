"use client";

export type Lang = "en" | "ms" | "zh";

const BASE: Record<Lang, string> = {
  ms: "audio/voice-apps-malay",
  en: "audio/voice-apps-english",
  zh: "audio/voice-apps-chinese",
};

export async function playAudioByKey(lang: Lang, key: string): Promise<boolean> {
  const base = BASE[lang] || BASE.en;
  
  // SANITIZE: Remove spaces and force lowercase to match image_a672a5.png
  const sanitizedKey = String(key).toLowerCase().trim().replace(/\s+/g, "-");
  
  // Use a relative path (remove the leading slash) for better Capacitor support
  const audioPath = `audio/${lang === 'zh' ? 'voice-apps-chinese' : lang === 'ms' ? 'voice-apps-malay' : 'voice-apps-english'}/${sanitizedKey}.mp3`;

  return new Promise((resolve) => {
    const audio = new Audio(audioPath);
    audio.play()
      .then(() => resolve(true))
      .catch((err) => {
        console.error("Playback failed for:", audioPath, err);
        resolve(false);
      });
  });
}