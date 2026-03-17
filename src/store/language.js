import { create } from "zustand";
function applyDocumentLanguage(lang) {
    if (typeof document === "undefined")
        return;
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
}
function getInitialLanguage() {
    if (typeof window === "undefined")
        return "ar";
    const saved = window.localStorage.getItem("site_language");
    return saved === "en" ? "en" : "ar";
}
export const useLanguage = create((set, get) => ({
    lang: getInitialLanguage(),
    setLang: (lang) => {
        applyDocumentLanguage(lang);
        if (typeof window !== "undefined")
            window.localStorage.setItem("site_language", lang);
        set({ lang });
    },
    toggleLang: () => {
        const next = get().lang === "ar" ? "en" : "ar";
        applyDocumentLanguage(next);
        if (typeof window !== "undefined")
            window.localStorage.setItem("site_language", next);
        set({ lang: next });
    },
}));
export { applyDocumentLanguage };
