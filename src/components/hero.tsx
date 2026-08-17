'use client';

import { useEffect, useState } from 'react'

const slides = [
  { id: 'web', titleAr: 'مواقع رقمية مبهرة', titleEn: 'Epic Websites', descAr: 'نصمم واجهات تأسر الزوار وتبني هوية لا تنسى لعلامتك التجارية.', descEn: 'We design interfaces that captivate visitors and build an unforgettable identity.', color: '#0284c7' },
  { id: 'apps', titleAr: 'تطبيقات جوال ثورية', titleEn: 'Revolutionary Apps', descAr: 'تطبيقات فائقة السرعة تتفاعل مع المستخدم بذكاء وسلاسة.', descEn: 'Ultra-fast apps that interact with users smartly and smoothly.', color: '#2563eb' },
  { id: 'ecommerce', titleAr: 'متاجر سريعة التحويل', titleEn: 'High-Converting Stores', descAr: 'منصات بيع مصممة لمضاعفة المبيعات وتجربة تسوق واضحة.', descEn: 'Sales platforms engineered to grow revenue with a clear shopping experience.', color: '#8b5cf6' },
  { id: 'uiux', titleAr: 'تجارب بصرية UI/UX', titleEn: 'Visual Experiences', descAr: 'رحلة مستخدم تجمع بين الجمال الفني والوظيفة التقنية.', descEn: 'Creative user journeys that merge aesthetics with technical function.', color: '#0ea5e9' },
  { id: 'seo', titleAr: 'تصدر محركات البحث', titleEn: 'Search Dominance', descAr: 'بنية تقنية ومحتوى يساعدانك على الظهور بثبات في جوجل.', descEn: 'Technical structure and content that help you rank consistently.', color: '#0f766e' },
]

function CyberEntity({ type, color }: { type: string; color: string }) {
  if (type === 'apps') {
    return (
      <div className="relative flex h-28 w-20 items-center justify-center">
        <div className="hero-float absolute h-full w-full rounded-3xl border-2 p-2 shadow-sm" style={{ borderColor: color, boxShadow: `0 0 22px ${color}33` }}>
          <div className="mx-auto h-1 w-8 rounded-full" style={{ backgroundColor: color }} />
          <div className="my-4 h-16 overflow-hidden rounded-xl opacity-20" style={{ backgroundColor: color }}>
            <div className="hero-scan h-8 w-full opacity-70" style={{ backgroundColor: color }} />
          </div>
          <div className="mx-auto h-1 w-5 rounded-full" style={{ backgroundColor: color }} />
        </div>
      </div>
    )
  }

  if (type === 'ecommerce') {
    return (
      <div className="relative flex h-28 w-28 items-center justify-center [perspective:500px]">
        <div className="hero-cube absolute h-20 w-20 border-2" style={{ borderColor: color, boxShadow: `0 0 24px ${color}44` }} />
        <div className="hero-cube-reverse absolute h-20 w-20 border" style={{ borderColor: color }} />
        <div className="h-4 w-4 rounded-full" style={{ backgroundColor: color, boxShadow: `0 0 18px ${color}` }} />
      </div>
    )
  }

  if (type === 'uiux') {
    return (
      <div className="relative flex h-28 w-28 items-center justify-center">
        <svg viewBox="0 0 100 100" className="hero-spin absolute h-full w-full overflow-visible">
          <polygon points="50,0 100,25 100,75 50,100 0,75 0,25" fill="none" stroke={color} strokeWidth="1.4" opacity="0.65" />
        </svg>
        <svg viewBox="0 0 100 100" className="hero-spin-reverse absolute h-20 w-20 overflow-visible">
          <polygon points="50,10 90,50 50,90 10,50" fill="none" stroke={color} strokeWidth="2" />
        </svg>
      </div>
    )
  }

  if (type === 'seo') {
    return (
      <div className="relative flex h-28 w-28 items-center justify-center">
        <div className="hero-spin absolute h-full w-full rounded-full border border-t-2" style={{ borderColor: `${color}22`, borderTopColor: color }} />
        <div className="hero-spin-reverse absolute h-20 w-20 rounded-full border border-b-2" style={{ borderColor: `${color}22`, borderBottomColor: color }} />
        <div className="h-8 w-8 rounded-full" style={{ backgroundColor: color, boxShadow: `0 0 24px ${color}` }} />
      </div>
    )
  }

  return (
    <div className="relative flex h-28 w-28 items-center justify-center">
      <div className="hero-spin absolute h-full w-full rounded-full border-2 border-dashed" style={{ borderColor: color, opacity: 0.55 }} />
      <div className="hero-spin-reverse absolute h-20 w-20 rounded-full border border-dotted" style={{ borderColor: color, opacity: 0.75 }} />
      <div className="hero-pulse h-10 w-10 rounded-full" style={{ backgroundColor: color, boxShadow: `0 0 24px ${color}` }} />
    </div>
  )
}

export default function Hero({ locale = 'ar' }: { locale?: 'ar' | 'en' }) {
  const isEnglish = locale === 'en'
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [])

  const getLayout = (index: number) => {
    const diff = (index - currentIndex + slides.length) % slides.length
    if (diff === 0) return { shift: '0px', scale: 1, rotate: 0, opacity: 1, z: 50 }
    if (diff === 1) return { shift: 'clamp(180px, 28vw, 330px)', scale: 0.9, rotate: -14, opacity: 0.64, z: 40 }
    if (diff === 2) return { shift: 'clamp(320px, 48vw, 560px)', scale: 0.78, rotate: -24, opacity: 0.28, z: 30 }
    if (diff === slides.length - 2) return { shift: 'calc(-1 * clamp(320px, 48vw, 560px))', scale: 0.78, rotate: 24, opacity: 0.28, z: 30 }
    return { shift: 'calc(-1 * clamp(180px, 28vw, 330px))', scale: 0.9, rotate: 14, opacity: 0.64, z: 40 }
  }

  return (
    <section className="relative flex min-h-[430px] flex-col items-center justify-start overflow-hidden bg-white pb-6" id="home">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0284c70a_1px,transparent_1px),linear-gradient(to_bottom,#0284c70a_1px,transparent_1px)] bg-[size:42px_42px]" />
      <div className="hero-aurora absolute inset-x-0 top-10 mx-auto h-80 w-[min(760px,90vw)] rounded-full opacity-50 blur-3xl" />

      <div className="relative z-20 h-[320px] w-full max-w-7xl overflow-hidden px-4 [perspective:1100px] sm:h-[340px]">
        {slides.map((slide, index) => {
          const layout = getLayout(index)
          const active = layout.z === 50
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentIndex(index)}
              className={`absolute top-4 h-[285px] w-[min(720px,88vw)] cursor-pointer rounded-[1.65rem] text-start transition-all duration-700 ease-out ${active ? 'hero-card-active' : ''}`}
              style={{
                left: `calc(50% + ${layout.shift})`,
                zIndex: layout.z,
                opacity: layout.opacity,
                transform: `translateX(-50%) scale(${layout.scale}) rotateY(${layout.rotate}deg)`,
                transformStyle: 'preserve-3d',
              }}
              aria-label={isEnglish ? slide.titleEn : slide.titleAr}
            >
              <div className="h-full rounded-[1.65rem] p-[1px]" style={{ background: active ? `linear-gradient(135deg, ${slide.color}80, rgba(255,255,255,0.95) 48%, ${slide.color}80)` : 'rgba(203,213,225,.9)' }}>
                <div className={`relative flex h-full overflow-hidden rounded-[1.55rem] border border-white/80 bg-white/95 shadow-xl backdrop-blur ${isEnglish ? 'flex-row' : 'flex-row-reverse'}`} dir={isEnglish ? 'ltr' : 'rtl'}>
                  <div className={`relative flex w-2/5 items-center justify-center overflow-hidden bg-slate-50 ${isEnglish ? 'border-r' : 'border-l'} border-slate-100`}>
                    <div className="absolute inset-0 opacity-25" style={{ background: `radial-gradient(circle at center, ${slide.color}, transparent 68%)` }} />
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:10px_10px]" />
                    <CyberEntity type={slide.id} color={slide.color} />
                  </div>
                  <div className="flex w-3/5 flex-col justify-center p-5 sm:p-7">
                    <span className="mb-2 font-mono text-[10px] font-bold uppercase tracking-widest" style={{ color: slide.color }}>
                      {isEnglish ? 'Selected Service' : 'الخدمة المحددة'}
                    </span>
                    <h2 className="mb-3 text-2xl font-black leading-tight text-slate-950 sm:text-3xl">
                      {isEnglish ? slide.titleEn : slide.titleAr}
                    </h2>
                    <p className="mb-5 line-clamp-3 text-sm font-medium leading-7 text-slate-600">
                      {isEnglish ? slide.descEn : slide.descAr}
                    </p>
                    <span className="inline-flex w-fit items-center justify-center rounded-xl px-5 py-2 text-xs font-black uppercase text-white shadow-sm" style={{ backgroundColor: slide.color }}>
                      {isEnglish ? 'Activate now' : 'تفعيل الخدمة'}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>

      <div className="relative z-30 flex flex-col items-center gap-3" dir={isEnglish ? 'ltr' : 'rtl'}>
        <div className="flex gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentIndex(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${index === currentIndex ? 'w-9' : 'w-2 bg-slate-300 hover:bg-slate-400'}`}
              style={{ backgroundColor: index === currentIndex ? slide.color : undefined }}
              aria-label={isEnglish ? slide.titleEn : slide.titleAr}
            />
          ))}
        </div>
        <a
          href="https://api.whatsapp.com/send?phone=967785035794&text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7"
          target="_blank"
          rel="noreferrer"
          className="inline-flex flex-wrap items-center justify-center gap-2 text-lg font-black text-slate-900 transition hover:text-primary sm:text-2xl"
        >
          <span>{isEnglish ? 'Contact or inquire' : 'للتواصل او الاستفسار'}</span>
          <span dir="ltr">+967 785 035 794</span>
        </a>
      </div>
    </section>
  )
}
