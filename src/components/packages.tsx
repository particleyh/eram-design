export default function Packages({ locale = 'ar' }: { locale?: 'ar' | 'en' }) {
  const isEnglish = locale === 'en';

  const t = {
    badge: isEnglish ? 'Our Packages' : 'باقاتنا',
    title: isEnglish ? 'Three Flexible Tiers for Your Project' : 'ثلاث باقات مرنة تناسب نوع المشروع ومرحلته',
    desc: isEnglish ? 'Choose the right starting point, and we can scale features later.' : 'اختر باقة مناسبة لنقطة البداية الحالية، ثم نوسّع المشروع لاحقاً بحسب الخدمات.',
    btnStarter: isEnglish ? 'ORDER STARTER' : 'اطلب باقة البداية',
    btnPro: isEnglish ? 'ORDER PRO ➔' : 'اطلب باقة الأعمال ➔',
    btnEnterprise: isEnglish ? 'ORDER ENTERPRISE' : 'اطلب الحلول المتقدمة',
  };

  const p1 = {
    badge: 'STARTER',
    title: isEnglish ? 'Starter' : 'باقة البداية',
    desc: isEnglish ? 'For new businesses needing a fast, clear digital presence.' : 'للأنشطة الجديدة والشركات التي تحتاج حضوراً رقمياً سريعاً وواضحاً.',
    features: isEnglish ? [
      'Modern intro site with core sections',
      'Fully responsive on Mobile & Desktop',
      'Basic SEO & Speed optimization',
      'Direct WhatsApp & Social linking'
    ] : [
      'موقع تعريفي حديث مع أقسام أساسية مرتبة',
      'تصميم متجاوب بالكامل على الجوال والكمبيوتر',
      'تهيئة أولية للسرعة ومحركات البحث',
      'ربط مباشر بوسائل التواصل وواتساب'
    ]
  };

  const p2 = {
    badge: isEnglish ? 'PRO (RECOMMENDED)' : 'الأكثر طلباً',
    title: isEnglish ? 'Pro' : 'باقة الأعمال',
    desc: isEnglish ? 'For companies needing a complete site for marketing and sales.' : 'للشركات التي تحتاج موقعاً متكاملاً يعرض الخدمات ويخدم التسويق والمبيعات.',
    features: isEnglish ? [
      'Organized services, projects & inner pages',
      'Custom design & professional digital identity',
      'Deep performance & structural optimization',
      'Clear Call-to-Actions & Contact forms'
    ] : [
      'صفحات خدمات ومشاريع ومحتوى داخلي منظم',
      'تصميم مخصص وهوية رقمية احترافية',
      'تحسين أعمق للأداء وبنية الصفحات',
      'نماذج تواصل ودعوات واضحة لاتخاذ الإجراء'
    ]
  };

  const p3 = {
    badge: 'ENTERPRISE',
    title: isEnglish ? 'Enterprise' : 'الحلول المتقدمة',
    desc: isEnglish ? 'For complex projects needing an E-store, Admin Panel, or App.' : 'للمشاريع التي تحتاج متجراً أو نظاماً خاصاً أو لوحة تحكم أو تطبيقاً.',
    features: isEnglish ? [
      'Custom development based on business logic',
      'Admin Panel & internal functions',
      'API integrations & third-party sync',
      'Highly scalable for future expansions'
    ] : [
      'تطوير مخصص بحسب طبيعة المشروع والعمليات',
      'لوحة تحكم أو وظائف داخلية حسب نطاق العمل',
      'تكاملات برمجية وواجهات API عند الحاجة',
      'جاهزية للتوسع وإضافة مزايا مستقبلية'
    ]
  };

  return (
    <section className="section py-16 lg:py-24 bg-slate-50 relative overflow-hidden" id="packages">
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        <div className="reveal text-center max-w-3xl mx-auto mb-16 flex flex-col items-center" style={{ "--reveal-delay": "0s" } as any}>
          <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-mono text-xs tracking-widest uppercase mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-ping"></span>
            {t.badge}
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 tracking-tight drop-shadow-sm text-center">
            {t.title}
          </h2>
          <p className="text-lg text-slate-600 font-medium max-w-2xl text-center">
            {t.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center relative z-10 w-full" dir={isEnglish ? 'ltr' : 'rtl'}>
          
          {/* Starter */}
          <div className="reveal relative p-8 bg-white rounded-[2.5rem] border border-slate-200 hover:border-slate-300 shadow-md transition-all duration-500 flex flex-col h-full text-center items-center" style={{ "--reveal-delay": "0s" } as any}>
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-slate-100 text-slate-600 text-[10px] font-mono font-bold tracking-widest px-4 py-1.5 rounded-full border border-slate-200 uppercase whitespace-nowrap">{p1.badge}</span>
            <div className="text-3xl font-black text-slate-900 mb-3 mt-6">{p1.title}</div>
            <p className="text-sm text-slate-600 mb-8 border-b border-slate-100 pb-6 text-center w-full">{p1.desc}</p>
            <ul className="space-y-4 mb-10 flex-grow packageList w-full text-center md:text-start flex flex-col items-center md:items-start">
              {p1.features.map((f, i) => <li key={i} className="flex items-center gap-2 text-sm text-slate-700 justify-center md:justify-start w-full">{f}</li>)}
            </ul>
            <div className="mt-auto w-full">
              <a className="block w-full text-center px-6 py-4 bg-slate-100 text-slate-900 rounded-xl font-bold border border-slate-200 hover:bg-slate-200 transition-all uppercase tracking-wider text-sm" href="/#contact">{t.btnStarter}</a>
            </div>
          </div>

          {/* Pro */}
          <div className="reveal relative p-10 bg-gradient-to-b from-blue-50 to-white border-2 border-primary shadow-lg lg:-translate-y-4 flex flex-col h-full z-20 text-center items-center" style={{ "--reveal-delay": "0.1s" } as any}>
            <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-mono font-black tracking-widest px-6 py-2 rounded-full shadow-sm uppercase whitespace-nowrap">{p2.badge}</span>
            <div className="text-4xl font-black text-primary mb-3 mt-6">{p2.title}</div>
            <p className="text-sm text-slate-700 mb-8 border-b border-primary/10 pb-6 font-medium text-center w-full">{p2.desc}</p>
            <ul className="space-y-4 mb-10 flex-grow packageList w-full text-center md:text-start flex flex-col items-center md:items-start">
              {p2.features.map((f, i) => <li key={i} className="flex items-center gap-2 text-sm text-slate-900 font-bold justify-center md:justify-start w-full">{f}</li>)}
            </ul>
            <div className="mt-auto w-full">
              <a className="btn-cyber block w-full text-center px-6 py-4 bg-primary text-white rounded-xl font-black shadow-md hover:scale-105 transition-all uppercase tracking-wider text-sm" href="/#contact">{t.btnPro}</a>
            </div>
          </div>

          {/* Enterprise */}
          <div className="reveal relative p-8 bg-white rounded-[2.5rem] border border-slate-200 hover:border-slate-300 shadow-md transition-all duration-500 flex flex-col h-full text-center items-center" style={{ "--reveal-delay": "0.2s" } as any}>
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-slate-100 text-slate-600 text-[10px] font-mono font-bold tracking-widest px-4 py-1.5 rounded-full border border-slate-200 uppercase whitespace-nowrap">{p3.badge}</span>
            <div className="text-3xl font-black text-slate-900 mb-3 mt-6">{p3.title}</div>
            <p className="text-sm text-slate-600 mb-8 border-b border-slate-100 pb-6 text-center w-full">{p3.desc}</p>
            <ul className="space-y-4 mb-10 flex-grow packageList w-full text-center md:text-start flex flex-col items-center md:items-start">
              {p3.features.map((f, i) => <li key={i} className="flex items-center gap-2 text-sm text-slate-700 justify-center md:justify-start w-full">{f}</li>)}
            </ul>
            <div className="mt-auto w-full">
              <a className="block w-full text-center px-6 py-4 bg-slate-100 text-slate-900 rounded-xl font-bold border border-slate-200 hover:bg-slate-200 transition-all uppercase tracking-wider text-sm" href="/#contact">{t.btnEnterprise}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}