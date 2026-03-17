import React from "react"
import Header from "../components/Header"
import SiteFooter from "../components/SiteFooter"
import ProductCard from "../components/ProductCard"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { products } from "../data/products"
import { getCategories, getCategoryLabel } from "../lib/catalog"
import { useLanguage } from "../store/language"
import { useUI } from "../store/ui"

function useFilteredProducts(lang: "ar" | "en") {
  const { search, category } = useUI()

  return React.useMemo(() => {
    const q = search.trim().toLowerCase()

    return products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category
      const name = lang === "ar" ? product.name : (product.nameEn ?? product.name)
      const description = lang === "ar" ? (product.description ?? "") : (product.descriptionEn ?? product.description ?? "")
      const categoryText = lang === "ar" ? product.category : (product.categoryEn ?? product.category)

      return (
        matchesCategory &&
        (q.length === 0 ||
          name.toLowerCase().includes(q) ||
          description.toLowerCase().includes(q) ||
          categoryText.toLowerCase().includes(q))
      )
    })
  }, [category, lang, search])
}

function usePriceBounds() {
  return React.useMemo(() => {
    const values = products.map((product) => product.price)
    return { min: Math.min(...values), max: Math.max(...values) }
  }, [])
}

export default function ProductsPage(): React.ReactElement {
  const { lang } = useLanguage()
  const isAr = lang === "ar"
  const categories = React.useMemo(() => getCategories(), [])
  const filtered = useFilteredProducts(lang)
  const { category, setCategory } = useUI()
  const { min, max } = usePriceBounds()
  const [minPrice, setMinPrice] = React.useState(min)
  const [maxPrice, setMaxPrice] = React.useState(max)
  const [sort, setSort] = React.useState<"rating" | "price-asc" | "price-desc">("rating")
  const [compact, setCompact] = React.useState(false)

  React.useEffect(() => {
    setMinPrice(min)
    setMaxPrice(max)
  }, [min, max])

  const items = React.useMemo(() => {
    const withinRange = filtered.filter((product) => product.price >= minPrice && product.price <= maxPrice)
    const sorted = [...withinRange]

    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating)
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price)
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price)

    return sorted
  }, [filtered, maxPrice, minPrice, sort])

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <section className="mb-8 rounded-3xl border bg-card/70 p-6 shadow-sm backdrop-blur">
          <div className="max-w-3xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
              {isAr ? "صفحة المنتجات" : "Products Page"}
            </p>
            <h1 className="text-3xl font-black tracking-tight md:text-4xl">
              {isAr ? "كل منتجات المتجر في صفحة واحدة" : "All Store Products In One Page"}
            </h1>
            <p className="mt-3 text-muted-foreground">
              {isAr
                ? "تصفح المنتجات، فلتر حسب القسم والسعر، ثم رتّب النتائج بالطريقة التي تناسبك."
                : "Browse products, filter by category and price, then sort results the way you want."}
            </p>
          </div>
        </section>

        <section className="mb-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black tracking-tight">{isAr ? "المنتجات" : "Products"}</h2>
              <p className="text-sm text-muted-foreground">
                {isAr ? `عدد النتائج: ${items.length}` : `Results count: ${items.length}`}
              </p>
            </div>
            <Button variant="outline" className="bg-transparent" onClick={() => setCompact((value) => !value)}>
              {compact ? (isAr ? "عرض واسع" : "Wide View") : (isAr ? "عرض مضغوط" : "Compact View")}
            </Button>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            <FilterPill active={category === "all"} onClick={() => setCategory("all")}>
              {isAr ? "الكل" : "All"}
            </FilterPill>
            {categories.map((item) => (
              <FilterPill key={item.key} active={category === item.key} onClick={() => setCategory(item.key)}>
                {lang === "ar" ? item.labelAr : item.labelEn}
              </FilterPill>
            ))}
          </div>

          <div className="mb-6 rounded-2xl border bg-card/70 p-4 shadow-sm backdrop-blur">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">{isAr ? "السعر" : "Price"}</label>
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                  <Input
                    type="number"
                    min={min}
                    max={maxPrice}
                    value={minPrice}
                    onChange={(e) => setMinPrice(Math.max(min, Math.min(Number(e.target.value) || min, maxPrice)))}
                  />
                  <span className="text-xs text-muted-foreground">{isAr ? "إلى" : "To"}</span>
                  <Input
                    type="number"
                    min={minPrice}
                    max={max}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Math.max(minPrice, Math.min(Number(e.target.value) || max, max)))}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input type="range" min={min} max={max} value={minPrice} onChange={(e) => setMinPrice(Math.min(Number(e.target.value), maxPrice))} />
                  <input type="range" min={min} max={max} value={maxPrice} onChange={(e) => setMaxPrice(Math.max(Number(e.target.value), minPrice))} />
                </div>
              </div>

              <div className="flex flex-wrap items-end gap-2 md:col-span-2">
                <FilterPill active={sort === "rating"} onClick={() => setSort("rating")}>
                  {isAr ? "الأعلى تقييما" : "Top Rated"}
                </FilterPill>
                <FilterPill active={sort === "price-asc"} onClick={() => setSort("price-asc")}>
                  {isAr ? "الأقل سعرا" : "Lowest Price"}
                </FilterPill>
                <FilterPill active={sort === "price-desc"} onClick={() => setSort("price-desc")}>
                  {isAr ? "الأعلى سعرا" : "Highest Price"}
                </FilterPill>
              </div>
            </div>
          </div>

          {category !== "all" && (
            <div className="mb-4 text-sm text-muted-foreground">
              {isAr ? "القسم الحالي:" : "Current category:"} {getCategoryLabel(category, lang)}
            </div>
          )}

          <div className={`grid gap-4 ${compact ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`}>
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {items.length === 0 && (
            <div className="rounded-xl border p-10 text-center text-muted-foreground">
              {isAr ? "لا توجد نتائج مطابقة الآن." : "No matching results found."}
            </div>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm transition ${active ? "border-transparent bg-foreground text-background" : "bg-background hover:bg-muted"}`}
    >
      {children}
    </button>
  )
}
