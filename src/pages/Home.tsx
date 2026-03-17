import React from "react"
import { Link } from "react-router"
import { ArrowRight, BadgeCheck, Headphones, Lock, Sparkles, Truck } from "lucide-react"
import Header from "../components/Header"
import NajdiLogo, { brand } from "../components/Logo"
import ProductCard from "../components/ProductCard"
import PromoBanner from "../components/PromoBanner"
import SiteFooter from "../components/SiteFooter"
import { Button } from "../components/ui/button"
import { products } from "../data/products"
import { getCategories } from "../lib/catalog"
import { useLanguage } from "../store/language"
import { useUI } from "../store/ui"

export default function HomePage(): React.ReactElement {
  const { lang } = useLanguage()
  const { setCategory } = useUI()
  const isAr = lang === "ar"
  const [pointer, setPointer] = React.useState({ x: 50, y: 40 })
  const featuredProducts = React.useMemo(() => [...products].sort((a, b) => b.rating - a.rating).slice(0, 4), [])
  const categories = React.useMemo(() => getCategories().slice(0, 4), [])

  return (
    <div className="min-h-screen">
      <Header />

      <section
        className="relative overflow-hidden border-b border-white/10"
        onMouseMove={(e) => {
          const box = (e.currentTarget as HTMLDivElement).getBoundingClientRect()
          setPointer({
            x: ((e.clientX - box.left) / box.width) * 100,
            y: ((e.clientY - box.top) / box.height) * 100,
          })
        }}
        style={{
          background:
            "linear-gradient(120deg, rgba(14,23,52,0.98) 0%, rgba(20,54,87,0.95) 45%, rgba(15,103,92,0.92) 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{
            background: `radial-gradient(520px circle at ${pointer.x}% ${pointer.y}%, rgba(244,161,0,0.28), transparent 55%)`,
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:20px_20px] opacity-30" />

        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-14 text-center text-white">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs">
            <Sparkles className="size-3.5" />
            {isAr ? "تجربة متجر مقسمة بوضوح" : "A Clear Multi-Page Store Experience"}
          </span>

          <NajdiLogo type="lockup" size={58} invert label="Nagedy" />

          <h1 className="text-balance text-4xl font-black tracking-tight md:text-6xl">
            {isAr ? "الآن المتجر مقسم إلى صفحات أوضح" : "The Store Is Now Split Into Clear Pages"}
          </h1>

          <p className="max-w-2xl text-pretty text-lg/8 text-white/85">
            {isAr
              ? "بدلا من صفحة طويلة واحدة، أصبح لديك صفحات مستقلة للمنتجات والأقسام والتواصل وسياسة الخصوصية."
              : "Instead of one long page, you now have dedicated pages for products, categories, contact, and privacy."}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/products">
              <Button size="lg" className="min-w-44 bg-white text-slate-900 hover:bg-white/90">
                {isAr ? "اذهب إلى المنتجات" : "Go To Products"}
              </Button>
            </Link>
            <Link to="/categories">
              <Button variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/15">
                {isAr ? "تصفح الأقسام" : "Browse Categories"}
              </Button>
            </Link>
          </div>

          <div className="relative mt-4 aspect-[16/7] w-full overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-2xl shadow-black/20 backdrop-blur-sm">
            <PromoBanner />
          </div>

          <div className="mt-3 grid w-full grid-cols-2 gap-3 text-start sm:grid-cols-4">
            <Feature icon={<Truck className="size-5" />} title={isAr ? "شحن سريع" : "Fast Shipping"} desc={isAr ? "توصيل سريع لكل المدن" : "Fast delivery to all cities"} />
            <Feature icon={<Lock className="size-5" />} title={isAr ? "دفع آمن" : "Secure Payment"} desc={isAr ? "حماية للمدفوعات والبيانات" : "Protected payments and data"} />
            <Feature icon={<Headphones className="size-5" />} title={isAr ? "دعم مباشر" : "Live Support"} desc={isAr ? "صفحة تواصل مستقلة" : "A dedicated contact page"} />
            <Feature icon={<BadgeCheck className="size-5" />} title={isAr ? "تنقل أوضح" : "Clear Navigation"} desc={isAr ? "صفحات منفصلة بدل صفحة واحدة" : "Separate pages instead of one long view"} />
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-2xl font-black tracking-tight">{isAr ? "أقسام الموقع" : "Site Sections"}</h2>
            <p className="text-sm text-muted-foreground">
              {isAr ? "اختصرنا الطريق إلى الصفحات الأساسية داخل المتجر." : "Quick access to the main store pages."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {categories.map((category) => (
              <article key={category.key} className="rounded-2xl border bg-card/70 p-5 shadow-sm">
                <p className="text-sm text-muted-foreground">{isAr ? "قسم" : "Category"}</p>
                <h3 className="mt-2 text-xl font-black">{lang === "ar" ? category.labelAr : category.labelEn}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {isAr ? "افتح صفحة المنتجات مع تفعيل فلتر هذا القسم مباشرة." : "Open the products page with this category filter already applied."}
                </p>
                <Link
                  to="/products"
                  onClick={() => setCategory(category.key)}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600"
                >
                  {isAr ? "عرض المنتجات" : "View Products"}
                  <ArrowRight className="size-4" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black tracking-tight">{isAr ? "منتجات مميزة" : "Featured Products"}</h2>
              <p className="text-sm text-muted-foreground">
                {isAr ? "معاينة سريعة قبل الانتقال إلى صفحة المنتجات الكاملة." : "A quick preview before opening the full products page."}
              </p>
            </div>

            <Link to="/products">
              <Button variant="outline" className="bg-transparent">
                {isAr ? "كل المنتجات" : "All Products"}
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section
          className="rounded-3xl p-6 text-white"
          style={{ background: "linear-gradient(120deg, rgba(244,161,0,0.95) 0%, rgba(20,54,87,0.96) 45%, rgba(15,103,92,0.95) 100%)" }}
        >
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h3 className="text-2xl font-black">{isAr ? "صفحات إضافية للموقع" : "Additional Site Pages"}</h3>
              <p className="text-white/80">
                {isAr
                  ? "أضفنا صفحات مستقلة للتواصل وسياسة الخصوصية حتى تصبح الروابط عملية وليست شكلية."
                  : "Dedicated contact and privacy pages now make the footer links functional instead of placeholders."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to="/contact">
                <Button className="bg-slate-900 text-white hover:bg-slate-800">{isAr ? "تواصل معنا" : "Contact Us"}</Button>
              </Link>
              <Link to="/privacy">
                <Button variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/15">
                  {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="group flex items-start gap-3 rounded-xl border border-white/20 bg-white/10 p-3 text-white backdrop-blur-sm transition-transform duration-300 hover:-translate-y-0.5">
      <div className="grid size-9 place-items-center rounded-md shadow-lg" style={{ backgroundColor: brand.gold, color: "#1c1c1c" }} aria-hidden="true">
        {icon}
      </div>
      <div>
        <p className="text-sm font-bold">{title}</p>
        <p className="text-xs text-white/85">{desc}</p>
      </div>
    </div>
  )
}
