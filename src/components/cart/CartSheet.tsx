import React from "react"
import { useCart } from "../../store/cart"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet"
import { Button } from "../ui/button"
import { Separator } from "../ui/separator"
import { Minus, Plus, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { useLanguage } from "../../store/language"

export interface CartSheetProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export default function CartSheet({ open, onOpenChange }: CartSheetProps): React.ReactElement {
  const cart = useCart()
  const lang = useLanguage((s) => s.lang)
  const isAr = lang === "ar"

  const handleCheckout = () => {
    toast.success(isAr ? "تم تأكيد طلبك بنجاح. شكرًا لتسوقك من نجدي." : "Your order has been confirmed. Thanks for shopping with Najdi.")
    cart.clear()
    onOpenChange?.(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <span className="hidden" />
      </SheetTrigger>

      <SheetContent side="left" className="w-[480px] max-w-[100vw]">
        <SheetHeader>
          <SheetTitle>{isAr ? "عربة التسوق" : "Shopping Cart"}</SheetTitle>
        </SheetHeader>

        <div className="mt-4 flex h-[80vh] flex-col">
          <div className="flex-1 space-y-4 overflow-auto pe-2">
            {cart.items.length === 0 && <p className="text-muted-foreground">{isAr ? "السلة فارغة." : "Your cart is empty."}</p>}

            {cart.items.map((item) => (
              <div key={item.product.id} className="flex items-center gap-3">
                <img src={item.product.image} alt={item.product.name} className="size-16 rounded-md object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 font-medium">{isAr ? item.product.name : (item.product.nameEn ?? item.product.name)}</p>
                  <p className="text-sm text-muted-foreground">{item.product.price.toFixed(2)} ج.م</p>
                </div>

                <div className="flex items-center gap-1">
                  <Button variant="outline" className="bg-transparent" onClick={() => cart.setQty(item.product.id, item.qty - 1)}>
                    <Minus className="size-4" />
                  </Button>
                  <span className="w-8 text-center">{item.qty}</span>
                  <Button variant="outline" className="bg-transparent" onClick={() => cart.setQty(item.product.id, item.qty + 1)}>
                    <Plus className="size-4" />
                  </Button>
                </div>

                <Button variant="outline" className="bg-transparent" onClick={() => cart.remove(item.product.id)}>
                  <Trash2 className="size-4 text-destructive" />
                </Button>
              </div>
            ))}
          </div>

          <Separator className="my-3" />

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{isAr ? "الإجمالي" : "Total"}</p>
              <p className="text-xl font-bold">{cart.total().toFixed(2)} ج.م</p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="bg-transparent" onClick={() => cart.clear()} disabled={cart.items.length === 0}>
                {isAr ? "إفراغ السلة" : "Clear Cart"}
              </Button>
              <Button onClick={handleCheckout} disabled={cart.items.length === 0}>
                {isAr ? "إتمام الشراء" : "Checkout"}
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
