import React from "react"
import { Link, useNavigate } from "react-router"
import { Eye, EyeOff, Facebook, LockKeyhole, Mail, Phone } from "lucide-react"
import { toast } from "sonner"
import Header from "../components/Header"
import NajdiLogo from "../components/Logo"
import SiteFooter from "../components/SiteFooter"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card"
import { Label } from "../components/ui/label"
import { Input } from "../components/ui/input"
import { Button } from "../components/ui/button"
import { useLanguage } from "../store/language"

export default function LoginPage(): React.ReactElement {
  const navigate = useNavigate()
  const { lang } = useLanguage()
  const isAr = lang === "ar"
  const [pointer, setPointer] = React.useState({ x: 50, y: 40 })
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [showPassword, setShowPassword] = React.useState(false)
  const [remember, setRemember] = React.useState(true)
  const [loading, setLoading] = React.useState(false)

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!email.trim() || !password.trim()) {
      toast.error(isAr ? "يرجى إدخال البريد الإلكتروني وكلمة المرور" : "Please enter email and password")
      return
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error(isAr ? "صيغة البريد الإلكتروني غير صحيحة" : "Invalid email format")
      return
    }
    if (password.length < 6) {
      toast.error(isAr ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل" : "Password must be at least 6 characters")
      return
    }

    setLoading(true)
    await new Promise((r) => window.setTimeout(r, 700))
    localStorage.setItem("auth_email", email)
    localStorage.setItem("auth_remember", remember ? "1" : "0")
    toast.success(isAr ? "تم تسجيل الدخول بنجاح" : "Login successful")
    setLoading(false)
    navigate("/")
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main
        className="relative isolate mx-auto min-h-[calc(100vh-84px)] max-w-6xl px-4 py-8 sm:py-10"
        onMouseMove={(e) => {
          const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect()
          setPointer({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100,
          })
        }}
        onMouseLeave={() => setPointer({ x: 50, y: 40 })}
      >
        <div
          className="auth-bg-glow pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-3xl transition-all duration-500"
          style={{
            background: `
              radial-gradient(460px 220px at ${pointer.x}% ${pointer.y}%, rgba(244, 161, 0, 0.24), transparent 60%),
              radial-gradient(560px 280px at ${100 - pointer.x}% 20%, rgba(59, 27, 179, 0.2), transparent 60%),
              radial-gradient(540px 260px at 50% ${100 - pointer.y}%, rgba(15, 103, 92, 0.18), transparent 60%)
            `,
          }}
        />
        <FloatingLogos />

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="auth-glass-panel hidden overflow-hidden rounded-2xl p-7 text-white lg:block">
            <h1 className="text-4xl font-black leading-tight">{isAr ? "مرحبًا بك في منصة Nagedy" : "Welcome to Nagedy Platform"}</h1>
            <p className="mt-3 text-white/85">
              {isAr
                ? "سجّل دخولك لإدارة الحساب، تتبع الطلبات، والوصول السريع إلى المفضلة."
                : "Sign in to manage your account, track orders, and access favorites quickly."}
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/90">
              <li>{isAr ? "• تجربة شراء أسرع" : "• Faster checkout experience"}</li>
              <li>{isAr ? "• عروض مخصصة لحسابك" : "• Personalized offers"}</li>
              <li>{isAr ? "• حفظ العناوين وطرق الدفع" : "• Save addresses and payment methods"}</li>
            </ul>
          </section>

          <Card className="auth-glass-panel mx-auto w-full max-w-md border-white/30 bg-white/10 backdrop-blur-2xl">
            <CardHeader>
              <CardTitle className="text-2xl font-black">{isAr ? "تسجيل الدخول" : "Login"}</CardTitle>
              <CardDescription className="text-muted-foreground/90">
                {isAr ? "ادخل بيانات حسابك للمتابعة" : "Enter your account credentials"}
              </CardDescription>
            </CardHeader>

            <form onSubmit={onSubmit}>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">{isAr ? "البريد الإلكتروني" : "Email"}</Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-white/35 bg-white/70 ps-9 dark:bg-black/30"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">{isAr ? "كلمة المرور" : "Password"}</Label>
                    <button type="button" className="text-xs text-muted-foreground hover:text-foreground">
                      {isAr ? "نسيت كلمة المرور؟" : "Forgot password?"}
                    </button>
                  </div>
                  <div className="relative">
                    <LockKeyhole className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-white/35 bg-white/70 ps-9 pe-10 dark:bg-black/30"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute end-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:bg-white/60 hover:text-foreground dark:hover:bg-black/30"
                      aria-label={showPassword ? (isAr ? "إخفاء كلمة المرور" : "Hide password") : (isAr ? "إظهار كلمة المرور" : "Show password")}
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="size-4 rounded border border-white/40 bg-white/70 dark:bg-black/30"
                  />
                  {isAr ? "تذكرني على هذا الجهاز" : "Remember me on this device"}
                </label>

                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">{isAr ? "أو المتابعة عبر:" : "Or continue with:"}</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <a href="#google" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/50 px-3 py-2 text-sm backdrop-blur hover:bg-white/70 dark:bg-black/30 dark:hover:bg-black/40">
                      <span className="font-semibold text-[#DB4437]">G</span>
                      Google
                    </a>
                    <a href="#phone" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/50 px-3 py-2 text-sm backdrop-blur hover:bg-white/70 dark:bg-black/30 dark:hover:bg-black/40">
                      <Phone className="size-4" />
                      {isAr ? "الهاتف" : "Phone"}
                    </a>
                    <a href="#facebook" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/50 px-3 py-2 text-sm backdrop-blur hover:bg-white/70 dark:bg-black/30 dark:hover:bg-black/40">
                      <Facebook className="size-4 text-[#1877F2]" />
                      Facebook
                    </a>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="flex-col gap-3">
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (isAr ? "جاري تسجيل الدخول..." : "Logging in...") : (isAr ? "دخول" : "Login")}
                </Button>
                <p className="text-sm text-muted-foreground">
                  {isAr ? "ليس لديك حساب؟" : "Don't have an account?"}{" "}
                  <Link to="/" className="font-medium text-foreground underline underline-offset-2">
                    {isAr ? "أنشئ حسابًا" : "Create one"}
                  </Link>
                </p>
              </CardFooter>
            </form>
          </Card>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

function FloatingLogos(): React.ReactElement {
  const points = [
    { top: "10%", left: "8%", size: 20, delay: "0s" },
    { top: "18%", left: "78%", size: 18, delay: "0.8s" },
    { top: "38%", left: "4%", size: 24, delay: "1.4s" },
    { top: "55%", left: "88%", size: 22, delay: "0.5s" },
    { top: "72%", left: "12%", size: 26, delay: "1.8s" },
    { top: "82%", left: "72%", size: 20, delay: "2.2s" },
  ]

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-3xl">
      {points.map((p, i) => (
        <div
          key={i}
          className="logo-orb"
          style={{
            top: p.top,
            left: p.left,
            animationDelay: p.delay,
          }}
        >
          <NajdiLogo type="icon" size={p.size} />
        </div>
      ))}
    </div>
  )
}
