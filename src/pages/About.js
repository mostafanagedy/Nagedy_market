import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router";
import Header from "../components/Header";
import NagedLogo from "../components/Logo";
import SiteFooter from "../components/SiteFooter";
import { Button } from "../components/ui/button";
import { useLanguage } from "../store/language";
export default function AboutPage() {
    const { lang } = useLanguage();
    const isAr = lang === "ar";
    return (_jsxs("div", { className: "min-h-screen", children: [_jsx(Header, {}), _jsxs("main", { className: "mx-auto max-w-6xl px-4 py-10", children: [_jsxs("section", { className: "rounded-2xl border bg-card/70 p-6 shadow-sm", children: [_jsxs("div", { className: "mb-4 flex items-center gap-3", children: [_jsx(NagedLogo, { type: "lockup", size: 42 }), _jsx("h1", { className: "text-3xl font-black", children: "About Us" })] }), _jsx("p", { className: "max-w-3xl text-muted-foreground", children: isAr
                                    ? "نحن في Nagedy Market نبني تجربة تسوق بسيطة وحديثة تجمع بين تنوع الأقسام وسهولة الوصول للمنتج بسرعة. نركز على الجودة، الشحن السريع، والدعم المستمر."
                                    : "At Nagedy Market, we build a simple and modern shopping experience with organized categories, fast access, and reliable service." })] }), _jsxs("section", { className: "mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3", children: [_jsx(AboutCard, { title: "+10K", desc: isAr ? "عميل راضٍ عن التجربة" : "Happy customers" }), _jsx(AboutCard, { title: "24/7", desc: isAr ? "دعم فني وخدمة عملاء" : "Technical and customer support" }), _jsx(AboutCard, { title: isAr ? "14 يوم" : "14 Days", desc: isAr ? "سياسة إرجاع مرنة" : "Flexible return policy" })] }), _jsxs("section", { className: "mt-8 rounded-2xl border p-6", children: [_jsx("h2", { className: "mb-3 text-xl font-bold", children: isAr ? "رؤيتنا" : "Our Vision" }), _jsx("p", { className: "text-muted-foreground", children: isAr
                                    ? "أن يكون Nagedy Market الخيار الأول للتسوق الإلكتروني في المنطقة عبر واجهة عصرية، أقسام منظمة، وخدمة موثوقة."
                                    : "To be the first choice for online shopping in the region through a modern interface, organized categories, and trusted service." }), _jsx(Link, { to: "/", className: "mt-4 inline-flex", children: _jsx(Button, { children: isAr ? "العودة إلى الرئيسية" : "Back to Home" }) })] })] }), _jsx(SiteFooter, {})] }));
}
function AboutCard({ title, desc }) {
    return (_jsxs("div", { className: "rounded-xl border bg-background p-5", children: [_jsx("p", { className: "text-2xl font-black", children: title }), _jsx("p", { className: "text-sm text-muted-foreground", children: desc })] }));
}
