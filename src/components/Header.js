import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React from "react";
import { NavLink, useNavigate } from "react-router";
import { ShoppingCart, Search, Sun, Moon, LogIn } from "lucide-react";
import NajdiLogo from "./Logo";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import CartSheet from "./cart/CartSheet";
import { getCategories } from "../lib/catalog";
import { useCart } from "../store/cart";
import { useUI } from "../store/ui";
import { useLanguage } from "../store/language";
function applyHtmlTheme(theme) {
    const root = document.documentElement;
    root.dataset.theme = theme;
    if (theme === "dark")
        root.classList.add("dark");
    else
        root.classList.remove("dark");
}
function useHtmlTheme() {
    const [isDark, setIsDark] = React.useState(false);
    React.useEffect(() => {
        const saved = localStorage.getItem("theme");
        const theme = saved === "light" || saved === "dark"
            ? saved
            : window.matchMedia?.("(prefers-color-scheme: dark)").matches
                ? "dark"
                : "light";
        setIsDark(theme === "dark");
        applyHtmlTheme(theme);
    }, []);
    const toggle = React.useCallback(() => {
        setIsDark((prev) => {
            const next = prev ? "light" : "dark";
            localStorage.setItem("theme", next);
            applyHtmlTheme(next);
            return !prev;
        });
    }, []);
    return { isDark, toggle };
}
function ThemeToggle({ isAr }) {
    const { isDark, toggle } = useHtmlTheme();
    return (_jsx(Button, { type: "button", variant: "outline", className: "bg-background/50 backdrop-blur", onClick: toggle, "aria-label": isAr ? "تبديل الوضع" : "Toggle theme", "aria-pressed": isDark, children: isDark ? _jsx(Sun, { className: "size-4" }) : _jsx(Moon, { className: "size-4" }) }));
}
export default function Header() {
    const cart = useCart();
    const { search, setSearch, setCategory } = useUI();
    const [open, setOpen] = React.useState(false);
    const [progress, setProgress] = React.useState(0);
    const searchRef = React.useRef(null);
    const navigate = useNavigate();
    const { lang, toggleLang } = useLanguage();
    const isAr = lang === "ar";
    const categoryTabs = React.useMemo(() => getCategories(), []);
    React.useEffect(() => {
        const onScroll = () => {
            const root = document.documentElement;
            const maxScroll = root.scrollHeight - root.clientHeight;
            const next = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
            setProgress(Math.max(0, Math.min(100, next)));
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    React.useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
                e.preventDefault();
                searchRef.current?.focus();
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);
    const handleSearchSubmit = React.useCallback((e) => {
        e.preventDefault();
        navigate("/products");
    }, [navigate]);
    return (_jsxs("header", { className: "sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65", children: [_jsx("div", { className: "pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-muted", children: _jsx("div", { className: "h-full bg-gradient-to-r from-cyan-500 via-emerald-500 to-amber-400 transition-all duration-150", style: { width: `${progress}%` } }) }), _jsxs("div", { className: "mx-auto flex max-w-6xl items-center gap-3 px-4 py-3", children: [_jsx(NavLink, { to: "/", className: "flex items-center gap-2 text-foreground", "aria-label": isAr ? "الصفحة الرئيسية" : "Home page", children: _jsx(NajdiLogo, { type: "lockup", size: 32, label: "Nagedy" }) }), _jsxs("nav", { className: "hidden items-center gap-1 rounded-full border bg-background/70 p-1 lg:flex", children: [_jsx(NavLink, { to: "/", className: ({ isActive }) => `rounded-full px-3 py-1.5 text-sm ${isActive ? "bg-foreground text-background" : "hover:bg-muted"}`, children: isAr ? "الرئيسية" : "Home" }), _jsx(NavLink, { to: "/products", className: ({ isActive }) => `rounded-full px-3 py-1.5 text-sm ${isActive ? "bg-foreground text-background" : "hover:bg-muted"}`, children: isAr ? "المنتجات" : "Products" }), _jsx(NavLink, { to: "/categories", className: ({ isActive }) => `rounded-full px-3 py-1.5 text-sm ${isActive ? "bg-foreground text-background" : "hover:bg-muted"}`, children: isAr ? "الأقسام" : "Categories" }), _jsx(NavLink, { to: "/about", className: ({ isActive }) => `rounded-full px-3 py-1.5 text-sm ${isActive ? "bg-foreground text-background" : "hover:bg-muted"}`, children: isAr ? "من نحن" : "About Us" })] }), _jsxs("form", { onSubmit: handleSearchSubmit, className: "ms-auto flex w-full max-w-xl items-center gap-1.5 sm:gap-2", role: "search", "aria-label": isAr ? "بحث عن المنتجات" : "Search products", children: [_jsxs("div", { className: "relative w-full", children: [_jsx(Search, { className: "pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), _jsx(Input, { ref: searchRef, value: search, onChange: (e) => setSearch(e.target.value), placeholder: isAr ? "ابحث عن منتج..." : "Search for a product...", className: "ps-9 pe-10" }), _jsx("span", { className: "pointer-events-none absolute end-2 top-1/2 hidden -translate-y-1/2 rounded border px-1.5 py-0.5 text-[10px] text-muted-foreground sm:block", children: "/" })] }), _jsx(ThemeToggle, { isAr: isAr }), _jsx(Button, { type: "button", variant: "outline", className: "bg-background/50 px-2.5 backdrop-blur", onClick: toggleLang, "aria-label": isAr ? "تحويل اللغة إلى الإنجليزية" : "Switch language to Arabic", children: isAr ? "EN" : "AR" }), _jsx(NavLink, { to: "/login", className: "md:hidden", children: _jsx(Button, { type: "button", variant: "outline", size: "icon", className: "bg-background/50 backdrop-blur", "aria-label": isAr ? "تسجيل الدخول" : "Login", children: _jsx(LogIn, { className: "size-4" }) }) }), _jsxs(Button, { type: "button", variant: "outline", className: "relative bg-background/50 backdrop-blur", onClick: () => setOpen(true), "aria-label": isAr ? "فتح عربة التسوق" : "Open cart", children: [_jsx(ShoppingCart, { className: "size-4" }), cart.count() > 0 && (_jsxs(_Fragment, { children: [_jsx("span", { className: "absolute -end-1 -top-1 inline-flex size-3 animate-ping rounded-full bg-emerald-500/70" }), _jsx(Badge, { className: "absolute -end-2 -top-2 rounded-full px-1.5 py-0 text-[10px]", children: cart.count() })] }))] })] })] }), _jsx("div", { className: "border-t bg-background/90", children: _jsx("div", { className: "mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-2", children: categoryTabs.map((tab) => (_jsx("button", { type: "button", onClick: () => {
                            setCategory(tab.key);
                            setSearch("");
                            navigate("/products");
                        }, className: "whitespace-nowrap rounded-full border px-3 py-1.5 text-xs transition hover:bg-muted", children: isAr ? tab.labelAr : tab.labelEn }, tab.key))) }) }), _jsx(CartSheet, { open: open, onOpenChange: setOpen })] }));
}
