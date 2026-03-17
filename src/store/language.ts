import { create } from "zustand"

export type SiteLanguage = "ar" | "en"

function applyDocumentLanguage(lang: SiteLanguage): void {
  if (typeof document === "undefined") return
  document.documentElement.setAttribute("lang", lang)
  document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr")
}

function getInitialLanguage(): SiteLanguage {
  if (typeof window === "undefined") return "ar"
  const saved = window.localStorage.getItem("site_language")
  return saved === "en" ? "en" : "ar"
}

interface LanguageState {
  lang: SiteLanguage
  setLang: (lang: SiteLanguage) => void
  toggleLang: () => void
}

export const useLanguage = create<LanguageState>((set, get) => ({
  lang: getInitialLanguage(),
  setLang: (lang) => {
    applyDocumentLanguage(lang)
    if (typeof window !== "undefined") window.localStorage.setItem("site_language", lang)
    set({ lang })
  },
  toggleLang: () => {
    const next: SiteLanguage = get().lang === "ar" ? "en" : "ar"
    applyDocumentLanguage(next)
    if (typeof window !== "undefined") window.localStorage.setItem("site_language", next)
    set({ lang: next })
  },
}))

export { applyDocumentLanguage }
