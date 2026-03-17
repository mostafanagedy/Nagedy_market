import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Header from "../components/Header";
import SiteFooter from "../components/SiteFooter";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { useLanguage } from "../store/language";
export default function ContactPage() {
    const { lang } = useLanguage();
    const isAr = lang === "ar";
    return (_jsxs("div", { className: "min-h-screen", children: [_jsx(Header, {}), _jsx("main", { className: "mx-auto max-w-6xl px-4 py-10", children: _jsxs("section", { className: "grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]", children: [_jsxs("div", { className: "rounded-3xl border bg-card/70 p-6 shadow-sm backdrop-blur", children: [_jsx("p", { className: "mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-600", children: isAr ? "تواصل معنا" : "Contact Us" }), _jsx("h1", { className: "text-3xl font-black tracking-tight md:text-4xl", children: isAr ? "صفحة مستقلة للدعم والاستفسارات" : "A Dedicated Page For Support And Inquiries" }), _jsx("p", { className: "mt-3 text-muted-foreground", children: isAr
                                        ? "بدلا من ترك روابط التواصل غير فعالة داخل الفوتر، أصبحت هنا صفحة واضحة لرسائل العملاء ومعلومات التواصل."
                                        : "Instead of leaving footer contact links inactive, this page now provides a clear place for customer inquiries and support details." }), _jsxs("div", { className: "mt-6 grid gap-4 sm:grid-cols-3", children: [_jsx(InfoCard, { title: "Email", value: "support@nagedy.market" }), _jsx(InfoCard, { title: isAr ? "الهاتف" : "Phone", value: "+20 100 000 0000" }), _jsx(InfoCard, { title: isAr ? "ساعات العمل" : "Hours", value: isAr ? "يوميا 9 ص - 10 م" : "Daily 9 AM - 10 PM" })] })] }), _jsx("form", { className: "rounded-3xl border bg-card/70 p-6 shadow-sm backdrop-blur", onSubmit: (e) => e.preventDefault(), children: _jsxs("div", { className: "space-y-4", children: [_jsx(Input, { placeholder: isAr ? "الاسم" : "Name" }), _jsx(Input, { type: "email", placeholder: isAr ? "البريد الإلكتروني" : "Email" }), _jsx(Input, { placeholder: isAr ? "عنوان الرسالة" : "Subject" }), _jsx(Textarea, { placeholder: isAr ? "اكتب رسالتك هنا" : "Write your message here", className: "min-h-36" }), _jsx(Button, { type: "submit", className: "w-full", children: isAr ? "إرسال الرسالة" : "Send Message" })] }) })] }) }), _jsx(SiteFooter, {})] }));
}
function InfoCard({ title, value }) {
    return (_jsxs("div", { className: "rounded-2xl border bg-background p-4", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: title }), _jsx("p", { className: "mt-1 font-semibold", children: value })] }));
}
