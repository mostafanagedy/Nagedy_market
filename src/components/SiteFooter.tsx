import React from "react"
import { Link } from "react-router"
import NajdiLogo from "./Logo"
import { Separator } from "./ui/separator"
import { useLanguage } from "../store/language"

export default function SiteFooter(): React.ReactElement {
  const lang = useLanguage((s) => s.lang)
  const isAr = lang === "ar"

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row">
        <div className="flex items-center gap-2">
          <NajdiLogo type="lockup" label="Nagedy" />
          <span className="text-sm text-muted-foreground">© {new Date().getFullYear()} Nagedy</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <Link to="/products" className="hover:text-foreground">
            {isAr ? "المنتجات" : "Products"}
          </Link>
          <Separator orientation="vertical" className="hidden h-4 sm:block" />
          <Link to="/categories" className="hover:text-foreground">
            {isAr ? "الأقسام" : "Categories"}
          </Link>
          <Separator orientation="vertical" className="hidden h-4 sm:block" />
          <Link to="/privacy" className="hover:text-foreground">
            {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
          </Link>
          <Separator orientation="vertical" className="hidden h-4 sm:block" />
          <Link to="/contact" className="hover:text-foreground">
            {isAr ? "تواصل معنا" : "Contact Us"}
          </Link>
        </div>
      </div>
    </footer>
  )
}
