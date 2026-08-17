import Link from 'next/link'
import Image from 'next/image'

export function SiteHeader({ locale = 'ar' }: { locale?: 'ar' | 'en' }) {
  const isEnglish = locale === 'en'
  const base = isEnglish ? '/en/' : '/'

  const navLinks = [
    { id: 'home', href: base, ar: 'الرئيسية', en: 'Home' },
    { id: 'services', href: `${base}#services`, ar: 'الخدمات', en: 'Services' },
    { id: 'contact', href: `${base}#contact`, ar: 'تواصل معنا', en: 'Contact' },
    { id: 'packages', href: `${base}#packages`, ar: 'الباقات', en: 'Packages' },
    { id: 'why-us', href: `${base}#why-us`, ar: 'طريقة العمل', en: 'Workflow' },
    { id: 'stats', href: `${base}#stats`, ar: 'أرقامنا', en: 'Stats' },
    { id: 'team', href: `${base}#team`, ar: 'الفريق', en: 'Team' },
    { id: 'faq', href: `${base}#faq`, ar: 'الأسئلة', en: 'FAQ' },
  ]

  return (
    <header className="fixed left-0 right-0 top-4 z-50 flex justify-center px-4 sm:px-6" dir={isEnglish ? 'ltr' : 'rtl'}>
      <div className="flex w-full max-w-7xl items-center justify-between rounded-full border border-slate-200 bg-white/90 px-5 py-3 shadow-[0_10px_35px_rgba(15,23,42,0.08)] backdrop-blur-md transition sm:px-6">
        <Link href={base} className="flex items-center gap-3">
          <Image
            alt={isEnglish ? 'Eram Design logo' : 'شعار إرم ديزاين'}
            width={40}
            height={40}
            src="/brand/eram-web-design.png"
            className="h-10 w-auto object-contain"
            priority
          />
          <div className="hidden lg:flex flex-col">
            <span className="text-xl font-black leading-none tracking-tight text-slate-900">
              {isEnglish ? 'ERAM DESIGN' : 'إرم ديزاين'}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
              {isEnglish ? 'SYSTEM.ONLINE' : 'تصميم وبرمجة'}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-bold text-slate-600 xl:flex">
          {navLinks.map((link) => (
            <Link key={link.id} href={link.href} className="transition hover:text-primary">
              {isEnglish ? link.en : link.ar}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={isEnglish ? '/' : '/en/'}
            className="hidden rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 font-mono text-xs font-bold text-slate-600 transition hover:border-primary hover:text-primary sm:flex"
          >
            {isEnglish ? 'AR' : 'EN'}
          </a>
          <a
            className="hidden rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-sky-700 md:flex"
            href="https://api.whatsapp.com/send?phone=967785035794&text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7"
            target="_blank"
            rel="noreferrer"
          >
            {isEnglish ? 'START PROJECT' : 'ابدأ مشروعك'}
          </a>

          <details className="relative xl:hidden">
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 marker:hidden">
              <span className="sr-only">{isEnglish ? 'Open menu' : 'فتح القائمة'}</span>
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div className={`absolute top-14 w-[min(86vw,320px)] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl ${isEnglish ? 'right-0' : 'left-0'}`}>
              <nav className="grid gap-1 text-center">
                {navLinks.map((link) => (
                  <Link key={link.id} href={link.href} className="rounded-xl px-4 py-3 text-base font-black text-slate-800 hover:bg-slate-50 hover:text-primary">
                    {isEnglish ? link.en : link.ar}
                  </Link>
                ))}
                <a
                  href={isEnglish ? '/' : '/en/'}
                  className="mt-3 rounded-xl bg-slate-100 p-3 text-base font-bold text-slate-900"
                >
                  {isEnglish ? 'التبديل للعربية' : 'Switch to English'}
                </a>
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}
