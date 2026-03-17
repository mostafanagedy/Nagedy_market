import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from "react";
import { useParams, Link } from "react-router";
import { products } from "../data/products";
import { Button } from "../components/ui/button";
import { Separator } from "../components/ui/separator";
import { useCart } from "../store/cart";
import { Star, ArrowRight } from "lucide-react";
import Header from "../components/Header";
import SiteFooter from "../components/SiteFooter";
import { toast } from "sonner";
import { useLanguage } from "../store/language";
function Rating({ value }) {
    const full = Math.floor(value);
    const half = value - full >= 0.5;
    return (_jsxs("div", { className: "flex items-center gap-0.5 text-amber-500", children: [Array.from({ length: 5 }).map((_, i) => (_jsx(Star, { className: `size-4 ${i < full ? "fill-amber-500" : ""} ${i === full && half ? "fill-amber-500/60" : ""}` }, i))), _jsx("span", { className: "ms-2 text-sm text-muted-foreground", children: value.toFixed(1) })] }));
}
export default function ProductDetails() {
    const params = useParams();
    const product = React.useMemo(() => products.find((p) => p.id === params.id), [params.id]);
    const cart = useCart();
    const lang = useLanguage((s) => s.lang);
    const isAr = lang === "ar";
    const [qty, setQty] = React.useState(1);
    if (!product) {
        return (_jsxs("div", { className: "min-h-screen", children: [_jsx(Header, {}), _jsxs("div", { className: "mx-auto max-w-6xl px-4 py-16", children: [_jsx("p", { className: "text-muted-foreground", children: isAr ? "المنتج غير موجود." : "Product not found." }), _jsx(Link, { to: "/", className: "inline-flex", children: _jsxs(Button, { variant: "outline", className: "mt-4 bg-transparent", children: [_jsx(ArrowRight, { className: "ms-1 size-4" }), isAr ? "عودة للرئيسية" : "Back to Home"] }) })] })] }));
    }
    const productName = isAr ? product.name : (product.nameEn ?? product.name);
    const productDescription = isAr ? product.description : (product.descriptionEn ?? product.description);
    const onAdd = () => {
        cart.add(product, qty);
        toast.success(isAr ? `تمت إضافة "${productName}" (${qty}) إلى السلة` : `"${productName}" (${qty}) added to cart`);
    };
    return (_jsxs("div", { className: "min-h-screen", children: [_jsx(Header, {}), _jsxs("main", { className: "mx-auto max-w-6xl px-4 py-10", children: [_jsxs("nav", { className: "mb-6 flex items-center gap-2 text-sm text-muted-foreground", children: [_jsx(Link, { to: "/", className: "hover:text-foreground", children: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629" }), _jsx("span", { children: "/" }), _jsx("span", { className: "line-clamp-1 text-foreground", children: productName })] }), _jsxs("div", { className: "grid grid-cols-1 gap-8 md:grid-cols-5", children: [_jsx("div", { className: "md:col-span-2", children: _jsx("div", { className: "overflow-hidden rounded-lg border bg-muted", children: _jsx("img", { src: product.image, alt: productName, className: "size-full object-cover", loading: "lazy" }) }) }), _jsxs("div", { className: "space-y-4 md:col-span-3", children: [_jsx("h1", { className: "text-2xl font-bold", children: productName }), _jsx(Rating, { value: product.rating }), _jsxs("p", { className: "text-3xl font-extrabold", children: [product.price.toFixed(2), " \u062C.\u0645"] }), productDescription && _jsx("p", { className: "text-muted-foreground", children: productDescription }), _jsx(Separator, {}), _jsxs("div", { className: "flex items-center gap-2", children: [_jsxs("div", { className: "flex items-center rounded-md border", children: [_jsx("button", { className: "px-3 py-2 text-lg", onClick: () => setQty((q) => Math.max(1, q - 1)), "aria-label": isAr ? "إنقاص الكمية" : "Decrease quantity", children: "-" }), _jsx("input", { type: "number", min: 1, value: qty, onChange: (e) => setQty(Math.max(1, Number(e.target.value) || 1)), className: "w-14 border-x bg-background px-2 py-2 text-center text-foreground outline-none", "aria-label": isAr ? "الكمية" : "Quantity" }), _jsx("button", { className: "px-3 py-2 text-lg", onClick: () => setQty((q) => q + 1), "aria-label": isAr ? "زيادة الكمية" : "Increase quantity", children: "+" })] }), _jsx(Button, { onClick: onAdd, children: isAr ? "أضف إلى السلة" : "Add to Cart" }), _jsx(Link, { to: "/products", className: "ms-auto inline-flex", children: _jsxs(Button, { variant: "outline", className: "bg-transparent", children: [_jsx(ArrowRight, { className: "ms-1 size-4" }), isAr ? "متابعة التسوق" : "Continue shopping"] }) })] })] })] })] }), _jsx(SiteFooter, {})] }));
}
