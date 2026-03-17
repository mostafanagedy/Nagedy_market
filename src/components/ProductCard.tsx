import React from "react"
import { Product } from "../lib/types"
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card"
import { Button } from "./ui/button"
import { useCart } from "../store/cart"
import { toast } from "sonner"
import { Eye, ShoppingBag, Star } from "lucide-react"
import { Link } from "react-router"
import { useLanguage } from "../store/language"

interface ProductCardProps {
  product: Product
}

function Rating({ value }: { value: number }) {
  const full = Math.floor(value)
  const half = value - full >= 0.5
  return (
    <div className="flex items-center gap-0.5 text-amber-500" aria-label={`تقييم ${value.toFixed(1)} من 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-4 ${i < full ? "fill-amber-500" : ""} ${i === full && half ? "fill-amber-500/60" : ""}`}
          aria-hidden="true"
        />
      ))}
      <span className="ms-1 text-xs text-muted-foreground">{value.toFixed(1)}</span>
    </div>
  )
}

export default function ProductCard({ product }: ProductCardProps): React.ReactElement {
  const cart = useCart()
  const lang = useLanguage((s) => s.lang)
  const isAr = lang === "ar"
  const productName = isAr ? product.name : (product.nameEn ?? product.name)
  const productDescription = isAr ? product.description : (product.descriptionEn ?? product.description)
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 })

  const onAdd = () => {
    cart.add(product, 1)
    toast.success(isAr ? `تمت إضافة "${productName}" إلى السلة` : `"${productName}" added to cart`)
  }

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({ x: (py - 0.5) * -8, y: (px - 0.5) * 8 })
  }

  return (
    <Card
      className="group h-full overflow-hidden border-white/40 bg-card/85 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
    >
      <CardHeader className="p-0">
        <div className="relative">
          <Link to={`/product/${product.id}`} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
              <img
                src={product.image}
                alt={productName}
                className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-85" />
            </div>
          </Link>

          <div className="pointer-events-none absolute inset-0 flex items-end justify-between p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <Link className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs text-slate-900" to={`/product/${product.id}`}>
              <Eye className="size-3.5" />
              {isAr ? "عرض" : "View"}
            </Link>
            <button
              type="button"
              onClick={onAdd}
              className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-emerald-500/95 px-2.5 py-1 text-xs text-white"
            >
              <ShoppingBag className="size-3.5" />
              {isAr ? "إضافة" : "Add"}
            </button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-2 p-4">
        <Link to={`/product/${product.id}`} className="block rounded hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <h3 className="line-clamp-1 text-base font-bold">{productName}</h3>
        </Link>
        <div className="flex items-center justify-between">
          <p className="text-lg font-black tracking-tight">{product.price.toFixed(2)} ج.م</p>
          <Rating value={product.rating} />
        </div>
        {productDescription && <p className="line-clamp-2 text-sm text-muted-foreground">{productDescription}</p>}
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button className="w-full" onClick={onAdd} aria-label={isAr ? `أضف ${productName} إلى السلة` : `Add ${productName} to cart`}>
          {isAr ? "أضف إلى السلة" : "Add to Cart"}
        </Button>
      </CardFooter>
    </Card>
  )
}
