import React from "react"
import { NavLink, useNavigate } from "react-router"
import { ShoppingCart, Search, Sun, Moon, LogIn } from "lucide-react"
import NajdiLogo from "./Logo"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Badge } from "./ui/badge"
import CartSheet from "./cart/CartSheet"
import { getCategories } from "../lib/catalog"
import { useCart } from "../store/cart"
import { useUI } from "../store/ui"
import { useLanguage } from "../store/language"

function applyHtmlTheme(theme: "light" | "dark"): void {
  const root = document.documentElement
  root.dataset.theme = theme
  if (theme === "dark") root.classList.add("dark")
  else root.classList.remove("dark")
}

function useHtmlTheme(): { isDark: boolean; toggle: () => void } {
  const [isDark, setIsDark] = React.useState(false)

  React.useEffect(() => {
    const saved = localStorage.getItem("theme")
    const theme: "light" | "dark" =
      saved === "light" || saved === "dark"
        ? saved
        : window.matchMedia?.("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"

    setIsDark(theme === "dark")
    applyHtmlTheme(theme)
  }, [])

  const toggle = React.useCallback(() => {
    setIsDark((prev) => {
      const next: "light" | "dark" = prev ? "light" : "dark"
      localStorage.setItem("theme", next)
      applyHtmlTheme(next)
      return !prev
    })
  }, [])

  return { isDark, toggle }
}

function ThemeToggle({ isAr }: { isAr: boolean }): React.ReactElement {
  const { isDark, toggle } = useHtmlTheme()

  return (
    <Button
      type="button"
      variant="outline"
      className="bg-background/50 backdrop-blur"
      onClick={toggle}
      aria-label={isAr ? "تبديل الوضع" : "Toggle theme"}
      aria-pressed={isDark}
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  )
}

export default function Header(): React.ReactElement {
  const cart = useCart()
  const { search, setSearch, setCategory } = useUI()
  const [open, setOpen] = React.useState(false)
  const [progress, setProgress] = React.useState(0)
  const searchRef = React.useRef<HTMLInputElement | null>(null)
  const navigate = useNavigate()
  const { lang, toggleLang } = useLanguage()
  const isAr = lang === "ar"
  const categoryTabs = React.useMemo(() => getCategories(), [])

  React.useEffect(() => {
    const onScroll = () => {
      const root = document.documentElement
      const maxScroll = root.scrollHeight - root.clientHeight
      const next = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0
      setProgress(Math.max(0, Math.min(100, next)))
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const handleSearchSubmit = React.useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault()
      navigate("/products")
    },
    [navigate]
  )

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-muted">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 via-emerald-500 to-amber-400 transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <NavLink to="/" className="flex items-center gap-2 text-foreground" aria-label={isAr ? "الصفحة الرئيسية" : "Home page"}>
          <NajdiLogo type="lockup" size={32} label="Nagedy" />
        </NavLink>

        <nav className="hidden items-center gap-1 rounded-full border bg-background/70 p-1 lg:flex">
          <NavLink to="/" className={({ isActive }) => `rounded-full px-3 py-1.5 text-sm ${isActive ? "bg-foreground text-background" : "hover:bg-muted"}`}>
            {isAr ? "الرئيسية" : "Home"}
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `rounded-full px-3 py-1.5 text-sm ${isActive ? "bg-foreground text-background" : "hover:bg-muted"}`}>
            {isAr ? "المنتجات" : "Products"}
          </NavLink>
          <NavLink to="/categories" className={({ isActive }) => `rounded-full px-3 py-1.5 text-sm ${isActive ? "bg-foreground text-background" : "hover:bg-muted"}`}>
            {isAr ? "الأقسام" : "Categories"}
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `rounded-full px-3 py-1.5 text-sm ${isActive ? "bg-foreground text-background" : "hover:bg-muted"}`}>
            {isAr ? "من نحن" : "About Us"}
          </NavLink>
        </nav>

        <form onSubmit={handleSearchSubmit} className="ms-auto flex w-full max-w-xl items-center gap-1.5 sm:gap-2" role="search" aria-label={isAr ? "بحث عن المنتجات" : "Search products"}>
          <div className="relative w-full">
            <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              ref={searchRef}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isAr ? "ابحث عن منتج..." : "Search for a product..."}
              className="ps-9 pe-10"
            />
            <span className="pointer-events-none absolute end-2 top-1/2 hidden -translate-y-1/2 rounded border px-1.5 py-0.5 text-[10px] text-muted-foreground sm:block">
              /
            </span>
          </div>

          <ThemeToggle isAr={isAr} />

          <Button
            type="button"
            variant="outline"
            className="bg-background/50 px-2.5 backdrop-blur"
            onClick={toggleLang}
            aria-label={isAr ? "تحويل اللغة إلى الإنجليزية" : "Switch language to Arabic"}
          >
            {isAr ? "EN" : "AR"}
          </Button>

          <NavLink to="/login" className="md:hidden">
            <Button type="button" variant="outline" size="icon" className="bg-background/50 backdrop-blur" aria-label={isAr ? "تسجيل الدخول" : "Login"}>
              <LogIn className="size-4" />
            </Button>
          </NavLink>

          <Button type="button" variant="outline" className="relative bg-background/50 backdrop-blur" onClick={() => setOpen(true)} aria-label={isAr ? "فتح عربة التسوق" : "Open cart"}>
            <ShoppingCart className="size-4" />
            {cart.count() > 0 && (
              <>
                <span className="absolute -end-1 -top-1 inline-flex size-3 animate-ping rounded-full bg-emerald-500/70" />
                <Badge className="absolute -end-2 -top-2 rounded-full px-1.5 py-0 text-[10px]">{cart.count()}</Badge>
              </>
            )}
          </Button>
        </form>
      </div>

      <div className="border-t bg-background/90">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-2">
          {categoryTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setCategory(tab.key)
                setSearch("")
                navigate("/products")
              }}
              className="whitespace-nowrap rounded-full border px-3 py-1.5 text-xs transition hover:bg-muted"
            >
              {isAr ? tab.labelAr : tab.labelEn}
            </button>
          ))}
        </div>
      </div>

      <CartSheet open={open} onOpenChange={setOpen} />
    </header>
  )
}
