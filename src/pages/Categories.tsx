import React from "react"
import { Link, useNavigate } from "react-router"
import Header from "../components/Header"
import SiteFooter from "../components/SiteFooter"
import { Button } from "../components/ui/button"
import { products } from "../data/products"
import { getCategories } from "../lib/catalog"
import { useLanguage } from "../store/language"
import { useUI } from "../store/ui"

export default function CategoriesPage(): React.ReactElement {
  const navigate = useNavigate()
  const { lang } = useLanguage()
  const isAr = lang === "ar"
  const { setCategory } = useUI()
  const categories = React.useMemo(() => getCategories(), [])

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <section className="mb-8 rounded-3xl border bg-card/70 p-6 shadow-sm backdrop-blur">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600">
            {isAr ? "صفحة الأقسام" : "Categories Page"}
          </p>
          <h1 className="text-3xl font-black tracking-tight md:text-4xl">
            {isAr ? "اختر القسم ثم انتقل مباشرة إلى منتجاته" : "Choose A Category And Jump To Its Products"}
          </h1>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            {isAr
              ? "هذه الصفحة تجمع أقسام المتجر بشكل منفصل حتى يصبح التنقل أوضح من الصفحة الواحدة الطويلة."
              : "This page organizes store categories separately so navigation is clearer than one long landing page."}
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => {
            const categoryProducts = products.filter((product) => product.category === category.key)
            const preview = categoryProducts.slice(0, 3)

            return (
              <article key={category.key} className="rounded-2xl border bg-card/70 p-5 shadow-sm">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-black">{lang === "ar" ? category.labelAr : category.labelEn}</h2>
                    <p className="text-sm text-muted-foreground">
                      {isAr ? `${categoryProducts.length} منتج` : `${categoryProducts.length} products`}
                    </p>
                  </div>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs">
                    {isAr ? "قسم" : "Category"}
                  </span>
                </div>

                <div className="space-y-2">
                  {preview.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      className="flex items-center justify-between rounded-xl border px-3 py-2 text-sm transition hover:bg-muted"
                    >
                      <span className="line-clamp-1">{lang === "ar" ? product.name : (product.nameEn ?? product.name)}</span>
                      <span className="font-semibold text-muted-foreground">{product.price.toFixed(0)}</span>
                    </Link>
                  ))}
                </div>

                <Button
                  className="mt-4 w-full"
                  onClick={() => {
                    setCategory(category.key)
                    navigate("/products")
                  }}
                >
                  {isAr ? "عرض منتجات القسم" : "View Category Products"}
                </Button>
              </article>
            )
          })}
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
