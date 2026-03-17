import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { CreditCard, ShieldCheck, Wallet, Clock, Tag, Percent, Gift, Zap } from "lucide-react";
import { brand } from "./Logo";
import { useLanguage } from "../store/language";
function OfferSlide({ offer, active, isAr }) {
    return (_jsxs("div", { className: `absolute inset-0 transition-all duration-600 will-change-transform ${active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"}`, "aria-hidden": !active, children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Badge, { className: "bg-white/90 text-black hover:bg-white", children: offer.discountBadge }), _jsxs("span", { className: "inline-flex items-center gap-1 rounded-md bg-black/30 px-2 py-1 text-xs", children: [_jsx(Clock, { className: "size-3.5" }), isAr ? "ينتهي خلال 48 ساعة" : "Ends in 48 hours"] })] }), _jsxs("div", { className: "mt-2", children: [_jsx("h3", { className: "text-balance text-2xl font-extrabold md:text-3xl", children: offer.title }), _jsxs("p", { className: "mt-1 flex items-center gap-2 text-white/85", children: [_jsx(Tag, { className: "size-4", style: { color: brand.gold } }), offer.subtitle] })] })] }));
}
export default function PromoBanner() {
    const { lang } = useLanguage();
    const isAr = lang === "ar";
    const offers = [
        {
            title: isAr ? "أقوى العروض والخصومات" : "Top Deals & Discounts",
            subtitle: isAr ? "خصومات حتى 40% على الإلكترونيات والأزياء" : "Up to 40% off electronics and fashion",
            discountBadge: isAr ? "عرض ساخن" : "Hot Deal",
        },
        {
            title: isAr ? "حزمة العودة للمدارس" : "Back to School Bundle",
            subtitle: isAr ? "خصم 30% على اللابتوبات والملحقات" : "30% off laptops and accessories",
            discountBadge: "Back to School",
        },
        {
            title: isAr ? "ويكند الذهب" : "Golden Weekend",
            subtitle: isAr ? "خصم إضافي 15% على السلة فوق 299 ج.م" : "Extra 15% on orders above 299 EGP",
            discountBadge: "Extra 15%",
        },
        {
            title: isAr ? "جمال وعناية" : "Beauty & Care",
            subtitle: isAr ? "حتى 35% على مستحضرات العناية بالبشرة" : "Up to 35% off skincare products",
            discountBadge: "Beauty Deals",
        },
    ];
    const [idx, setIdx] = React.useState(0);
    const [paused, setPaused] = React.useState(false);
    const parallaxRef = React.useRef(null);
    const [parallax, setParallax] = React.useState({ x: 0, y: 0 });
    React.useEffect(() => {
        if (paused)
            return;
        const t = setInterval(() => setIdx((i) => (i + 1) % offers.length), 4000);
        return () => clearInterval(t);
    }, [paused, offers.length]);
    const onMouseMove = (e) => {
        const el = parallaxRef.current;
        if (!el)
            return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / rect.width;
        const dy = (e.clientY - cy) / rect.height;
        setParallax({ x: dx * 8, y: dy * 8 });
    };
    const tickerItems = [
        { icon: _jsx(Zap, { className: "size-3.5" }), text: isAr ? "خصم فوري 10% مع الكود: NAJDI10" : "Instant 10% off with code: NAJDI10" },
        { icon: _jsx(Gift, { className: "size-3.5" }), text: isAr ? "هدية على كل طلب فوق 199 ج.م" : "Gift on every order above 199 EGP" },
        { icon: _jsx(Percent, { className: "size-3.5" }), text: isAr ? "عروض نهاية الأسبوع حتى 50%" : "Weekend offers up to 50%" },
        { icon: _jsx(ShieldCheck, { className: "size-3.5" }), text: isAr ? "ضمان استرجاع خلال 14 يوم" : "14-day return guarantee" },
        { icon: _jsx(Wallet, { className: "size-3.5" }), text: isAr ? "دفع عند الاستلام" : "Cash on Delivery" },
    ];
    return (_jsxs("div", { className: "relative grid h-full w-full grid-cols-1 items-stretch overflow-hidden md:grid-cols-2", "aria-label": isAr ? "بنر العروض والخصومات" : "Offers banner", onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false), children: [_jsx("style", { children: `
        @keyframes najdi-gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes najdi-ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes najdi-float {
          0% { transform: translateY(0) }
          50% { transform: translateY(-6px) }
          100% { transform: translateY(0) }
        }
      ` }), _jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0", style: {
                    background: "linear-gradient(120deg, rgba(244,161,0,0.25), rgba(59,27,179,0.25), rgba(110,84,217,0.25))",
                    backgroundSize: "200% 200%",
                    animation: "najdi-gradient-shift 12s ease-in-out infinite",
                } }), _jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0 opacity-30", style: {
                    backgroundImage: "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                    backgroundPosition: "0 0, 9px 9px",
                } }), _jsx(FloatingDot, { className: "left-6 top-6", delay: 0 }), _jsx(FloatingDot, { className: "right-10 top-8", delay: 0.8 }), _jsx(FloatingDot, { className: "left-14 bottom-8", delay: 0.4 }), _jsx(FloatingDot, { className: "right-8 bottom-6", delay: 1.2 }), _jsxs("div", { className: "relative z-10 flex h-full flex-col justify-center gap-4 p-6 text-white/95", children: [_jsx("div", { className: "relative h-28", children: offers.map((o, i) => (_jsx(OfferSlide, { offer: o, active: i === idx, isAr: isAr }, o.title))) }), _jsxs("ul", { className: "mt-0.5 grid grid-cols-1 gap-2 text-sm/6 sm:grid-cols-3", children: [_jsxs("li", { className: "flex items-center gap-2 rounded-md bg-white/10 px-3 py-2", children: [_jsx(Wallet, { className: "size-4", style: { color: brand.gold } }), isAr ? "دفع عند الاستلام" : "Cash on Delivery"] }), _jsxs("li", { className: "flex items-center gap-2 rounded-md bg-white/10 px-3 py-2", children: [_jsx(ShieldCheck, { className: "size-4 text-emerald-400" }), isAr ? "دفع آمن 100%" : "100% Secure Payment"] }), _jsxs("li", { className: "flex items-center gap-2 rounded-md bg-white/10 px-3 py-2", children: [_jsx(CreditCard, { className: "size-4 text-sky-300" }), isAr ? "تقسيط ميسر" : "Easy Installments"] })] }), _jsx("div", { className: "relative mt-1 overflow-hidden rounded-md bg-white/10 ring-1 ring-white/15", children: _jsx("div", { className: "flex min-w-max items-center gap-3 px-3 py-2", style: { animation: paused ? undefined : "najdi-ticker 22s linear infinite", width: "200%" }, children: [...tickerItems, ...tickerItems].map((item, i) => (_jsxs("div", { className: "inline-flex items-center gap-2 rounded-full bg-black/30 px-3 py-1 text-xs text-white/95", children: [item.icon, _jsx("span", { children: item.text })] }, `${item.text.slice(0, 8)}-${i}`))) }) }), _jsxs("div", { className: "mt-2 flex flex-wrap items-center gap-2", children: [_jsx("a", { href: "#products", children: _jsx(Button, { size: "sm", className: "min-w-28", children: isAr ? "تسوق الآن" : "Shop Now" }) }), _jsx(Button, { variant: "outline", size: "sm", className: "bg-transparent text-white", children: isAr ? "طرق الدفع" : "Payment Methods" })] })] }), _jsxs("div", { className: "relative hidden md:block", ref: parallaxRef, onMouseMove: onMouseMove, children: [_jsx("div", { "aria-hidden": "true", className: "pointer-events-none absolute inset-0", style: {
                            background: "radial-gradient(700px 300px at 80% 30%, rgba(244,161,0,0.28), transparent 60%), radial-gradient(600px 260px at 20% 70%, rgba(255,255,255,0.18), transparent 60%)",
                        } }), _jsxs("div", { className: "absolute inset-0 overflow-hidden will-change-transform transition-transform duration-200", style: { transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)` }, children: [_jsx("img", { src: "https://pub-cdn.sider.ai/u/U0O9H25XOR0/web-coder/689807f514f019f2a841bf5b/resource/d0ff164f-ad75-4934-b193-b14181f2937e.jpg", className: "h-full w-full object-cover", alt: "", "aria-hidden": "true" }), _jsx("div", { className: "absolute inset-0 bg-gradient-to-l from-black/25 to-transparent", "aria-hidden": "true" })] })] })] }));
}
function FloatingDot({ className, delay = 0 }) {
    return (_jsxs("span", { "aria-hidden": "true", className: "pointer-events-none absolute inline-block size-2 rounded-full", style: {
            backgroundColor: "rgba(255,255,255,0.6)",
            boxShadow: "0 0 0 3px rgba(255,255,255,0.12)",
            animation: `najdi-float 4.5s ease-in-out ${delay}s infinite`,
        }, children: [_jsx("span", { className: "absolute -inset-2 rounded-full", style: { backgroundColor: "rgba(255,255,255,0.06)" } }), _jsx("i", { className: className })] }));
}
