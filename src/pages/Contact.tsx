import React from "react"
import Header from "../components/Header"
import SiteFooter from "../components/SiteFooter"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Textarea } from "../components/ui/textarea"
import { useLanguage } from "../store/language"

export default function ContactPage(): React.ReactElement {
  const { lang } = useLanguage()
  const isAr = lang === "ar"

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border bg-card/70 p-6 shadow-sm backdrop-blur">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">
              {isAr ? "تواصل معنا" : "Contact Us"}
            </p>
            <h1 className="text-3xl font-black tracking-tight md:text-4xl">
              {isAr ? "صفحة مستقلة للدعم والاستفسارات" : "A Dedicated Page For Support And Inquiries"}
            </h1>
            <p className="mt-3 text-muted-foreground">
              {isAr
                ? "بدلا من ترك روابط التواصل غير فعالة داخل الفوتر، أصبحت هنا صفحة واضحة لرسائل العملاء ومعلومات التواصل."
                : "Instead of leaving footer contact links inactive, this page now provides a clear place for customer inquiries and support details."}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <InfoCard title="Email" value="support@nagedy.market" />
              <InfoCard title={isAr ? "الهاتف" : "Phone"} value="+20 100 000 0000" />
              <InfoCard title={isAr ? "ساعات العمل" : "Hours"} value={isAr ? "يوميا 9 ص - 10 م" : "Daily 9 AM - 10 PM"} />
            </div>
          </div>

          <form className="rounded-3xl border bg-card/70 p-6 shadow-sm backdrop-blur" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-4">
              <Input placeholder={isAr ? "الاسم" : "Name"} />
              <Input type="email" placeholder={isAr ? "البريد الإلكتروني" : "Email"} />
              <Input placeholder={isAr ? "عنوان الرسالة" : "Subject"} />
              <Textarea placeholder={isAr ? "اكتب رسالتك هنا" : "Write your message here"} className="min-h-36" />
              <Button type="submit" className="w-full">
                {isAr ? "إرسال الرسالة" : "Send Message"}
              </Button>
            </div>
          </form>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

function InfoCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-background p-4">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  )
}
