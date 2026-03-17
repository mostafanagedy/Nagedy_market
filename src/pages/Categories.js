import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from "react";
import { Link, useNavigate } from "react-router";
import Header from "../components/Header";
import SiteFooter from "../components/SiteFooter";
import { Button } from "../components/ui/button";
import { products } from "../data/products";
import { getCategories } from "../lib/catalog";
import { useLanguage } from "../store/language";
import { useUI } from "../store/ui";
export default function CategoriesPage() {
    const navigate = useNavigate();
    const { lang } = useLanguage();
    const isAr = lang === "ar";
    const { setCategory } = useUI();
    const categories = React.useMemo(() => getCategories(), []);
    return (_jsxs("div", { className: "min-h-screen", children: [_jsx(Header, {}), _jsxs("main", { className: "mx-auto max-w-6xl px-4 py-10", children: [_jsxs("section", { className: "mb-8 rounded-3xl border bg-card/70 p-6 shadow-sm backdrop-blur", children: [_jsx("p", { className: "mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600", children: isAr ? "صفحة الأقسام" : "Categories Page" }), _jsx("h1", { className: "text-3xl font-black tracking-tight md:text-4xl", children: isAr ? "اختر القسم ثم انتقل مباشرة إلى منتجاته" : "Choose A Category And Jump To Its Products" }), _jsx("p", { className: "mt-3 max-w-3xl text-muted-foreground", children: isAr
                                    ? "هذه الصفحة تجمع أقسام المتجر بشكل منفصل حتى يصبح التنقل أوضح من الصفحة الواحدة الطويلة."
                                    : "This page organizes store categories separately so navigation is clearer than one long landing page." })] }), _jsx("section", { className: "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3", children: categories.map((category) => {
                            const categoryProducts = products.filter((product) => product.category === category.key);
                            const preview = categoryProducts.slice(0, 3);
                            return (_jsxs("article", { className: "rounded-2xl border bg-card/70 p-5 shadow-sm", children: [_jsxs("div", { className: "mb-4 flex items-start justify-between gap-3", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-xl font-black", children: lang === "ar" ? category.labelAr : category.labelEn }), _jsx("p", { className: "text-sm text-muted-foreground", children: isAr ? `${categoryProducts.length} منتج` : `${categoryProducts.length} products` })] }), _jsx("span", { className: "rounded-full bg-muted px-3 py-1 text-xs", children: isAr ? "قسم" : "Category" })] }), _jsx("div", { className: "space-y-2", children: preview.map((product) => (_jsxs(Link, { to: `/product/${product.id}`, className: "flex items-center justify-between rounded-xl border px-3 py-2 text-sm transition hover:bg-muted", children: [_jsx("span", { className: "line-clamp-1", children: lang === "ar" ? product.name : (product.nameEn ?? product.name) }), _jsx("span", { className: "font-semibold text-muted-foreground", children: product.price.toFixed(0) })] }, product.id))) }), _jsx(Button, { className: "mt-4 w-full", onClick: () => {
                                            setCategory(category.key);
                                            navigate("/products");
                                        }, children: isAr ? "عرض منتجات القسم" : "View Category Products" })] }, category.key));
                        }) })] }), _jsx(SiteFooter, {})] }));
}
