import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from "react";
import Header from "../components/Header";
import SiteFooter from "../components/SiteFooter";
import ProductCard from "../components/ProductCard";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { products } from "../data/products";
import { getCategories, getCategoryLabel } from "../lib/catalog";
import { useLanguage } from "../store/language";
import { useUI } from "../store/ui";
function useFilteredProducts(lang) {
    const { search, category } = useUI();
    return React.useMemo(() => {
        const q = search.trim().toLowerCase();
        return products.filter((product) => {
            const matchesCategory = category === "all" || product.category === category;
            const name = lang === "ar" ? product.name : (product.nameEn ?? product.name);
            const description = lang === "ar" ? (product.description ?? "") : (product.descriptionEn ?? product.description ?? "");
            const categoryText = lang === "ar" ? product.category : (product.categoryEn ?? product.category);
            return (matchesCategory &&
                (q.length === 0 ||
                    name.toLowerCase().includes(q) ||
                    description.toLowerCase().includes(q) ||
                    categoryText.toLowerCase().includes(q)));
        });
    }, [category, lang, search]);
}
function usePriceBounds() {
    return React.useMemo(() => {
        const values = products.map((product) => product.price);
        return { min: Math.min(...values), max: Math.max(...values) };
    }, []);
}
export default function ProductsPage() {
    const { lang } = useLanguage();
    const isAr = lang === "ar";
    const categories = React.useMemo(() => getCategories(), []);
    const filtered = useFilteredProducts(lang);
    const { category, setCategory } = useUI();
    const { min, max } = usePriceBounds();
    const [minPrice, setMinPrice] = React.useState(min);
    const [maxPrice, setMaxPrice] = React.useState(max);
    const [sort, setSort] = React.useState("rating");
    const [compact, setCompact] = React.useState(false);
    React.useEffect(() => {
        setMinPrice(min);
        setMaxPrice(max);
    }, [min, max]);
    const items = React.useMemo(() => {
        const withinRange = filtered.filter((product) => product.price >= minPrice && product.price <= maxPrice);
        const sorted = [...withinRange];
        if (sort === "rating")
            sorted.sort((a, b) => b.rating - a.rating);
        if (sort === "price-asc")
            sorted.sort((a, b) => a.price - b.price);
        if (sort === "price-desc")
            sorted.sort((a, b) => b.price - a.price);
        return sorted;
    }, [filtered, maxPrice, minPrice, sort]);
    return (_jsxs("div", { className: "min-h-screen", children: [_jsx(Header, {}), _jsxs("main", { className: "mx-auto max-w-6xl px-4 py-10", children: [_jsx("section", { className: "mb-8 rounded-3xl border bg-card/70 p-6 shadow-sm backdrop-blur", children: _jsxs("div", { className: "max-w-3xl", children: [_jsx("p", { className: "mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600", children: isAr ? "صفحة المنتجات" : "Products Page" }), _jsx("h1", { className: "text-3xl font-black tracking-tight md:text-4xl", children: isAr ? "كل منتجات المتجر في صفحة واحدة" : "All Store Products In One Page" }), _jsx("p", { className: "mt-3 text-muted-foreground", children: isAr
                                        ? "تصفح المنتجات، فلتر حسب القسم والسعر، ثم رتّب النتائج بالطريقة التي تناسبك."
                                        : "Browse products, filter by category and price, then sort results the way you want." })] }) }), _jsxs("section", { className: "mb-6", children: [_jsxs("div", { className: "mb-5 flex flex-wrap items-center justify-between gap-3", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-2xl font-black tracking-tight", children: isAr ? "المنتجات" : "Products" }), _jsx("p", { className: "text-sm text-muted-foreground", children: isAr ? `عدد النتائج: ${items.length}` : `Results count: ${items.length}` })] }), _jsx(Button, { variant: "outline", className: "bg-transparent", onClick: () => setCompact((value) => !value), children: compact ? (isAr ? "عرض واسع" : "Wide View") : (isAr ? "عرض مضغوط" : "Compact View") })] }), _jsxs("div", { className: "mb-4 flex flex-wrap gap-2", children: [_jsx(FilterPill, { active: category === "all", onClick: () => setCategory("all"), children: isAr ? "الكل" : "All" }), categories.map((item) => (_jsx(FilterPill, { active: category === item.key, onClick: () => setCategory(item.key), children: lang === "ar" ? item.labelAr : item.labelEn }, item.key)))] }), _jsx("div", { className: "mb-6 rounded-2xl border bg-card/70 p-4 shadow-sm backdrop-blur", children: _jsxs("div", { className: "grid grid-cols-1 gap-4 md:grid-cols-3", children: [_jsxs("div", { className: "space-y-2", children: [_jsx("label", { className: "text-sm font-medium", children: isAr ? "السعر" : "Price" }), _jsxs("div", { className: "grid grid-cols-[1fr_auto_1fr] items-center gap-2", children: [_jsx(Input, { type: "number", min: min, max: maxPrice, value: minPrice, onChange: (e) => setMinPrice(Math.max(min, Math.min(Number(e.target.value) || min, maxPrice))) }), _jsx("span", { className: "text-xs text-muted-foreground", children: isAr ? "إلى" : "To" }), _jsx(Input, { type: "number", min: minPrice, max: max, value: maxPrice, onChange: (e) => setMaxPrice(Math.max(minPrice, Math.min(Number(e.target.value) || max, max))) })] }), _jsxs("div", { className: "grid grid-cols-2 gap-2", children: [_jsx("input", { type: "range", min: min, max: max, value: minPrice, onChange: (e) => setMinPrice(Math.min(Number(e.target.value), maxPrice)) }), _jsx("input", { type: "range", min: min, max: max, value: maxPrice, onChange: (e) => setMaxPrice(Math.max(Number(e.target.value), minPrice)) })] })] }), _jsxs("div", { className: "flex flex-wrap items-end gap-2 md:col-span-2", children: [_jsx(FilterPill, { active: sort === "rating", onClick: () => setSort("rating"), children: isAr ? "الأعلى تقييما" : "Top Rated" }), _jsx(FilterPill, { active: sort === "price-asc", onClick: () => setSort("price-asc"), children: isAr ? "الأقل سعرا" : "Lowest Price" }), _jsx(FilterPill, { active: sort === "price-desc", onClick: () => setSort("price-desc"), children: isAr ? "الأعلى سعرا" : "Highest Price" })] })] }) }), category !== "all" && (_jsxs("div", { className: "mb-4 text-sm text-muted-foreground", children: [isAr ? "القسم الحالي:" : "Current category:", " ", getCategoryLabel(category, lang)] })), _jsx("div", { className: `grid gap-4 ${compact ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`, children: items.map((product) => (_jsx(ProductCard, { product: product }, product.id))) }), items.length === 0 && (_jsx("div", { className: "rounded-xl border p-10 text-center text-muted-foreground", children: isAr ? "لا توجد نتائج مطابقة الآن." : "No matching results found." }))] })] }), _jsx(SiteFooter, {})] }));
}
function FilterPill({ active, onClick, children, }) {
    return (_jsx("button", { type: "button", onClick: onClick, className: `rounded-full border px-4 py-2 text-sm transition ${active ? "border-transparent bg-foreground text-background" : "bg-background hover:bg-muted"}`, children: children }));
}
