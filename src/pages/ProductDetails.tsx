import React from "react"
import { useParams, Link } from "react-router"
import { products } from "../data/products"
import { Button } from "../components/ui/button"
import { Separator } from "../components/ui/separator"
import { useCart } from "../store/cart"
import { Star, ArrowRight } from "lucide-react"
import Header from "../components/Header"
import SiteFooter from "../components/SiteFooter"
import { toast } from "sonner"
import { useLanguage } from "../store/language"

function Rating({ value }: { value: number }) {
  const full = Math.floor(value)
  const half = value - full >= 0.5
  return (
    <div className="flex items-center gap-0.5 text-amber-500">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`size-4 ${i < full ? "fill-amber-500" : ""} ${i === full && half ? "fill-amber-500/60" : ""}`} />
      ))}
      <span className="ms-2 text-sm text-muted-foreground">{value.toFixed(1)}</span>
    </div>
  )
}

export default function ProductDetails(): React.ReactElement {
  const params = useParams()
  const product = React.useMemo(() => products.find((p) => p.id === params.id), [params.id])
  const cart = useCart()
  const lang = useLanguage((s) => s.lang)
  const isAr = lang === "ar"
  const [qty, setQty] = React.useState(1)

  if (!product) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="text-muted-foreground">{isAr ? "المنتج غير موجود." : "Product not found."}</p>
          <Link to="/" className="inline-flex">
            <Button variant="outline" className="mt-4 bg-transparent">
              <ArrowRight className="ms-1 size-4" />
              {isAr ? "عودة للرئيسية" : "Back to Home"}
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const productName = isAr ? product.name : (product.nameEn ?? product.name)
  const productDescription = isAr ? product.description : (product.descriptionEn ?? product.description)

  const onAdd = () => {
    cart.add(product, qty)
    toast.success(isAr ? `تمت إضافة "${productName}" (${qty}) إلى السلة` : `"${productName}" (${qty}) added to cart`)
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">الرئيسية</Link>
          <span>/</span>
          <span className="line-clamp-1 text-foreground">{productName}</span>
        </nav>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
          <div className="md:col-span-2">
            <div className="overflow-hidden rounded-lg border bg-muted">
              <img src={product.image} alt={productName} className="size-full object-cover" loading="lazy" />
            </div>
          </div>

          <div className="space-y-4 md:col-span-3">
            <h1 className="text-2xl font-bold">{productName}</h1>
            <Rating value={product.rating} />
            <p className="text-3xl font-extrabold">{product.price.toFixed(2)} ج.م</p>
            {productDescription && <p className="text-muted-foreground">{productDescription}</p>}
            <Separator />
            <div className="flex items-center gap-2">
              <div className="flex items-center rounded-md border">
                <button className="px-3 py-2 text-lg" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label={isAr ? "إنقاص الكمية" : "Decrease quantity"}>-</button>
                <input
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                  className="w-14 border-x bg-background px-2 py-2 text-center text-foreground outline-none"
                  aria-label={isAr ? "الكمية" : "Quantity"}
                />
                <button className="px-3 py-2 text-lg" onClick={() => setQty((q) => q + 1)} aria-label={isAr ? "زيادة الكمية" : "Increase quantity"}>+</button>
              </div>
              <Button onClick={onAdd}>{isAr ? "أضف إلى السلة" : "Add to Cart"}</Button>
              <Link to="/products" className="ms-auto inline-flex">
                <Button variant="outline" className="bg-transparent">
                  <ArrowRight className="ms-1 size-4" />
                  {isAr ? "متابعة التسوق" : "Continue shopping"}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
