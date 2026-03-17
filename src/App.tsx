import React from "react"
import { HashRouter, Route, Routes } from "react-router"
import { Toaster } from "sonner"
import HomePage from "./pages/Home"
import ProductsPage from "./pages/Products"
import CategoriesPage from "./pages/Categories"
import AboutPage from "./pages/About"
import ContactPage from "./pages/Contact"
import PrivacyPage from "./pages/Privacy"
import LoginPage from "./pages/Login"
import ProductDetails from "./pages/ProductDetails"
import { applyDocumentLanguage, useLanguage } from "./store/language"

export default function App() {
  const lang = useLanguage((s) => s.lang)

  React.useEffect(() => {
    applyDocumentLanguage(lang)
  }, [lang])

  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"}>
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </HashRouter>
      <Toaster richColors position="top-center" />
    </div>
  )
}
