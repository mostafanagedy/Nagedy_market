import React from "react"
import Header from "../components/Header"
import SiteFooter from "../components/SiteFooter"
import { useLanguage } from "../store/language"

export default function PrivacyPage(): React.ReactElement {
  const { lang } = useLanguage()
  const isAr = lang === "ar"

  const sections = [
    {
      title: isAr ? "البيانات التي نجمعها" : "Data We Collect",
      body: isAr
        ? "نجمع بيانات أساسية مثل الاسم، البريد الإلكتروني، وعناصر السلة لتحسين تجربة الشراء وإتمام الطلبات."
        : "We collect essential data such as name, email, and cart items to improve the shopping experience and complete orders.",
    },
    {
      title: isAr ? "كيفية استخدام البيانات" : "How We Use Data",
      body: isAr
        ? "نستخدم البيانات لإدارة الطلبات، تحسين الواجهة، إرسال التحديثات المهمة، وتقديم دعم أفضل للعملاء."
        : "We use data to manage orders, improve the interface, send important updates, and provide better customer support.",
    },
    {
      title: isAr ? "حماية المعلومات" : "Information Protection",
      body: isAr
        ? "نطبق ممارسات حماية مناسبة للحد من الوصول غير المصرح به والحفاظ على معلومات المستخدمين."
        : "We apply appropriate protection practices to reduce unauthorized access and safeguard user information.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-4xl px-4 py-10">
        <section className="rounded-3xl border bg-card/70 p-6 shadow-sm backdrop-blur">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
            {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
          </p>
          <h1 className="text-3xl font-black tracking-tight md:text-4xl">
            {isAr ? "صفحة مستقلة لسياسة الخصوصية" : "A Dedicated Privacy Policy Page"}
          </h1>
          <p className="mt-3 text-muted-foreground">
            {isAr
              ? "تم تحويل رابط الخصوصية إلى صفحة حقيقية داخل الموقع لتوضيح طريقة جمع البيانات واستخدامها."
              : "The privacy link now points to a real page inside the site explaining how data is collected and used."}
          </p>
        </section>

        <section className="mt-6 space-y-4">
          {sections.map((section) => (
            <article key={section.title} className="rounded-2xl border bg-card/70 p-5 shadow-sm">
              <h2 className="text-xl font-bold">{section.title}</h2>
              <p className="mt-2 text-muted-foreground">{section.body}</p>
            </article>
          ))}
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
