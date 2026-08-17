export default function CustomerBenefits({ locale = 'ar' }: { locale?: 'ar' | 'en' }) {
  const isEnglish = locale === 'en';

  const t = {
    badge: isEnglish ? 'Why Choose Us' : 'القيمة المضافة',
    title: isEnglish ? 'What Do You Get With Us?' : 'ما الذي ستحصل عليه معنا؟',
    desc: isEnglish ? 'Working with us is more than just code. It is an integrated experience that ends with a top-ranking project.' : 'العمل معنا ليس مجرد كود برمجي، بل تجربة متكاملة تبدأ بفهم احتياجاتك وتنتهي بمشروع يتصدر ويحقق أهدافه.',
  };

  const benefits = [
    {
      titleAr: 'تقنيات حديثة ومعايير موثوقة',
      titleEn: 'Modern Tech & Reliable Standards',
      descAr: 'نستخدم أحدث تقنيات الويب والتطبيقات ومعايير برمجية واضحة في الأداء والأمان والتوافق.',
      descEn: 'We use the latest web/app technologies ensuring high performance, security, and compatibility.',
      color: 'primary',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    },
    {
      titleAr: 'تصميم وبرمجة ضمن فريق واحد',
      titleEn: 'Unified Design & Dev Team',
      descAr: 'نطوّر الواجهة والهيكل البرمجي والمحتوى في مسار واحد حتى يكون المشروع متناسقاً وجاهزاً للعمل.',
      descEn: 'We develop the UI, backend structure, and content in one pipeline for perfect harmony.',
      color: 'secondary',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    },
    {
      titleAr: 'سرعة وتجربة استخدام قوية',
      titleEn: 'Speed & Strong UX',
      descAr: 'نهتم بسرعة التحميل ووضوح الاستخدام على الجوال والكمبيوتر لأن هذا ما يصنع الانطباع الأول.',
      descEn: 'We care about loading speed and clarity on mobile/desktop because it makes the vital first impression.',
      color: 'accent-pink',
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
    }
  ];

  return (
    <section className="section py-16 lg:py-24 bg-white border-t border-slate-100 relative overflow-hidden" id="customer-benefits">
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        <div className="reveal text-center max-w-3xl mx-auto mb-16 flex flex-col items-center" style={{ "--reveal-delay": "0s" } as any}>
          <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-mono text-xs tracking-widest uppercase mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
            {t.badge}
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 leading-tight drop-shadow-sm text-center">
            {t.title}
          </h2>
          <p className="text-lg text-slate-600 font-medium text-center">
            {t.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full" dir={isEnglish ? 'ltr' : 'rtl'}>
          {benefits.map((b, idx) => (
            <div key={idx} className={`reveal flex flex-col items-center text-center gap-4 p-8 bg-slate-50 rounded-2xl border border-slate-200 transition-all duration-300 group hover:shadow-md hover:bg-white w-full`} style={{ "--reveal-delay": `${idx * 0.1}s` } as any}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-white shadow-sm border border-slate-200 group-hover:scale-110 transition-transform`}>
                <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">{b.icon}</svg>
              </div>
              <strong className={`text-xl font-black text-slate-900 transition-colors w-full text-center`}>{isEnglish ? b.titleEn : b.titleAr}</strong>
              <p className="text-slate-600 leading-relaxed text-sm font-medium text-center w-full">{isEnglish ? b.descEn : b.descAr}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}