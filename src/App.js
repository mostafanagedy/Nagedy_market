import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from "react";
import { HashRouter, Route, Routes } from "react-router";
import { Toaster } from "sonner";
import HomePage from "./pages/Home";
import ProductsPage from "./pages/Products";
import CategoriesPage from "./pages/Categories";
import AboutPage from "./pages/About";
import ContactPage from "./pages/Contact";
import PrivacyPage from "./pages/Privacy";
import LoginPage from "./pages/Login";
import ProductDetails from "./pages/ProductDetails";
import { applyDocumentLanguage, useLanguage } from "./store/language";
export default function App() {
    const lang = useLanguage((s) => s.lang);
    React.useEffect(() => {
        applyDocumentLanguage(lang);
    }, [lang]);
    return (_jsxs("div", { dir: lang === "ar" ? "rtl" : "ltr", children: [_jsx(HashRouter, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(HomePage, {}) }), _jsx(Route, { path: "/products", element: _jsx(ProductsPage, {}) }), _jsx(Route, { path: "/categories", element: _jsx(CategoriesPage, {}) }), _jsx(Route, { path: "/about", element: _jsx(AboutPage, {}) }), _jsx(Route, { path: "/contact", element: _jsx(ContactPage, {}) }), _jsx(Route, { path: "/privacy", element: _jsx(PrivacyPage, {}) }), _jsx(Route, { path: "/login", element: _jsx(LoginPage, {}) }), _jsx(Route, { path: "/product/:id", element: _jsx(ProductDetails, {}) })] }) }), _jsx(Toaster, { richColors: true, position: "top-center" })] }));
}
