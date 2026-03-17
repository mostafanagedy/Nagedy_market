import React from "react"
import { Link } from "react-router"
import Header from "../components/Header"
import NagedLogo from "../components/Logo"
import SiteFooter from "../components/SiteFooter"
import { Button } from "../components/ui/button"
import { useLanguage } from "../store/language"

export default function AboutPage(): React.ReactElement {
  const { lang } = useLanguage()
  const isAr = lang === "ar"

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <section className="rounded-2xl border bg-card/70 p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <NagedLogo type="lockup" size={42} />
            <h1 className="text-3xl font-black">About Us</h1>
          </div>
          <p className="max-w-3xl text-muted-foreground">
            {isAr
              ? "نحن في Nagedy Market نبني تجربة تسوق بسيطة وحديثة تجمع بين تنوع الأقسام وسهولة الوصول للمنتج بسرعة. نركز على الجودة، الشحن السريع، والدعم المستمر."
              : "At Nagedy Market, we build a simple and modern shopping experience with organized categories, fast access, and reliable service."}
          </p>
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <AboutCard title="+10K" desc={isAr ? "عميل راضٍ عن التجربة" : "Happy customers"} />
          <AboutCard title="24/7" desc={isAr ? "دعم فني وخدمة عملاء" : "Technical and customer support"} />
          <AboutCard title={isAr ? "14 يوم" : "14 Days"} desc={isAr ? "سياسة إرجاع مرنة" : "Flexible return policy"} />
        </section>

        <section className="mt-8 rounded-2xl border p-6">
          <h2 className="mb-3 text-xl font-bold">{isAr ? "رؤيتنا" : "Our Vision"}</h2>
          <p className="text-muted-foreground">
            {isAr
              ? "أن يكون Nagedy Market الخيار الأول للتسوق الإلكتروني في المنطقة عبر واجهة عصرية، أقسام منظمة، وخدمة موثوقة."
              : "To be the first choice for online shopping in the region through a modern interface, organized categories, and trusted service."}
          </p>
          <Link to="/" className="mt-4 inline-flex">
            <Button>{isAr ? "العودة إلى الرئيسية" : "Back to Home"}</Button>
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

function AboutCard({ title, desc }: { title: string; desc: string }): React.ReactElement {
  return (
    <div className="rounded-xl border bg-background p-5">
      <p className="text-2xl font-black">{title}</p>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </div>
  )
}
