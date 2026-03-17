import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCart } from "../../store/cart";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../ui/sheet";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../store/language";
export default function CartSheet({ open, onOpenChange }) {
    const cart = useCart();
    const lang = useLanguage((s) => s.lang);
    const isAr = lang === "ar";
    const handleCheckout = () => {
        toast.success(isAr ? "تم تأكيد طلبك بنجاح. شكرًا لتسوقك من نجدي." : "Your order has been confirmed. Thanks for shopping with Najdi.");
        cart.clear();
        onOpenChange?.(false);
    };
    return (_jsxs(Sheet, { open: open, onOpenChange: onOpenChange, children: [_jsx(SheetTrigger, { asChild: true, children: _jsx("span", { className: "hidden" }) }), _jsxs(SheetContent, { side: "left", className: "w-[480px] max-w-[100vw]", children: [_jsx(SheetHeader, { children: _jsx(SheetTitle, { children: isAr ? "عربة التسوق" : "Shopping Cart" }) }), _jsxs("div", { className: "mt-4 flex h-[80vh] flex-col", children: [_jsxs("div", { className: "flex-1 space-y-4 overflow-auto pe-2", children: [cart.items.length === 0 && _jsx("p", { className: "text-muted-foreground", children: isAr ? "السلة فارغة." : "Your cart is empty." }), cart.items.map((item) => (_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("img", { src: item.product.image, alt: item.product.name, className: "size-16 rounded-md object-cover" }), _jsxs("div", { className: "min-w-0 flex-1", children: [_jsx("p", { className: "line-clamp-1 font-medium", children: isAr ? item.product.name : (item.product.nameEn ?? item.product.name) }), _jsxs("p", { className: "text-sm text-muted-foreground", children: [item.product.price.toFixed(2), " \u062C.\u0645"] })] }), _jsxs("div", { className: "flex items-center gap-1", children: [_jsx(Button, { variant: "outline", className: "bg-transparent", onClick: () => cart.setQty(item.product.id, item.qty - 1), children: _jsx(Minus, { className: "size-4" }) }), _jsx("span", { className: "w-8 text-center", children: item.qty }), _jsx(Button, { variant: "outline", className: "bg-transparent", onClick: () => cart.setQty(item.product.id, item.qty + 1), children: _jsx(Plus, { className: "size-4" }) })] }), _jsx(Button, { variant: "outline", className: "bg-transparent", onClick: () => cart.remove(item.product.id), children: _jsx(Trash2, { className: "size-4 text-destructive" }) })] }, item.product.id)))] }), _jsx(Separator, { className: "my-3" }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm text-muted-foreground", children: isAr ? "الإجمالي" : "Total" }), _jsxs("p", { className: "text-xl font-bold", children: [cart.total().toFixed(2), " \u062C.\u0645"] })] }), _jsxs("div", { className: "flex gap-2", children: [_jsx(Button, { variant: "outline", className: "bg-transparent", onClick: () => cart.clear(), disabled: cart.items.length === 0, children: isAr ? "إفراغ السلة" : "Clear Cart" }), _jsx(Button, { onClick: handleCheckout, disabled: cart.items.length === 0, children: isAr ? "إتمام الشراء" : "Checkout" })] })] })] })] })] }));
}
