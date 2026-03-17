import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router";
import NajdiLogo from "./Logo";
import { Separator } from "./ui/separator";
import { useLanguage } from "../store/language";
export default function SiteFooter() {
    const lang = useLanguage((s) => s.lang);
    const isAr = lang === "ar";
    return (_jsx("footer", { className: "border-t", children: _jsxs("div", { className: "mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(NajdiLogo, { type: "lockup", label: "Nagedy" }), _jsxs("span", { className: "text-sm text-muted-foreground", children: ["\u00A9 ", new Date().getFullYear(), " Nagedy"] })] }), _jsxs("div", { className: "flex flex-wrap items-center gap-3 text-sm text-muted-foreground", children: [_jsx(Link, { to: "/products", className: "hover:text-foreground", children: isAr ? "المنتجات" : "Products" }), _jsx(Separator, { orientation: "vertical", className: "hidden h-4 sm:block" }), _jsx(Link, { to: "/categories", className: "hover:text-foreground", children: isAr ? "الأقسام" : "Categories" }), _jsx(Separator, { orientation: "vertical", className: "hidden h-4 sm:block" }), _jsx(Link, { to: "/privacy", className: "hover:text-foreground", children: isAr ? "سياسة الخصوصية" : "Privacy Policy" }), _jsx(Separator, { orientation: "vertical", className: "hidden h-4 sm:block" }), _jsx(Link, { to: "/contact", className: "hover:text-foreground", children: isAr ? "تواصل معنا" : "Contact Us" })] })] }) }));
}
