export default function FAQ({ locale = 'ar' }: { locale?: 'ar' | 'en' }) {
  const isEnglish = locale === 'en';

  const t = {
    badge: isEnglish ? 'FAQ' : 'الأسئلة الشائعة',
    title: isEnglish ? 'Frequently Asked Questions' : 'أسئلة شائعة حول التنفيذ',
    desc: isEnglish ? 'Quick answers to the most common questions we receive.' : 'إجابات سريعة لأكثر الأسئلة التي تصلنا حول آلية العمل والتطوير.',
  };

  const faqs = [
    {
      qAr: 'كم يستغرق تنفيذ موقع شركة عادةً؟',
      qEn: 'How long does it take to build a corporate website?',
      aAr: 'المدة تعتمد على حجم المشروع وعدد الصفحات والوظائف المطلوبة، وبعد مراجعة المتطلبات نحدد خطة عمل ومدة متوقعة بشكل واضح.',
      aEn: 'The duration depends on the project size. Usually, it takes 1-2 weeks. After reviewing requirements, we provide a clear timeline.'
    },
    {
      qAr: 'هل يمكن تنفيذ موقع وتطبيق ضمن مشروع واحد؟',
      qEn: 'Can you build an app and website simultaneously?',
      aAr: 'نعم، ويمكن تنفيذ الموقع والتطبيق ضمن مسار واحد مع توحيد الهوية والتجربة بين القنوات المختلفة.',
      aEn: 'Yes, we can build both simultaneously, ensuring a unified identity and experience across all platforms with a shared database.'
    },
    {
      qAr: 'هل سيكون الموقع مناسباً للجوال؟',
      qEn: 'Will the website be mobile-friendly?',
      aAr: 'نعم، نبني الواجهة لتكون متجاوبة وسهلة الاستخدام على الهاتف والكمبيوتر لأن نسبة كبيرة من الزيارات تبدأ من الجوال.',
      aEn: 'Absolutely. We use a mobile-first approach ensuring the UI is fully responsive and flawless on all mobile devices and desktops.'
    },
    {
      qAr: 'هل تهتمون بسرعة الموقع وتهيئته للظهور؟',
      qEn: 'Do you optimize for speed and SEO?',
      aAr: 'نعم، نهتم بالسرعة وبنية الصفحات والعناوين والمحتوى الأساسي حتى يكون الموقع جاهزاً فنياً للظهور العضوي.',
      aEn: 'Yes, technical SEO and loading speed are foundational to our builds, ensuring you are technically ready to rank on Google.'
    }
  ];

  return (
    <section className="section py-16 lg:py-24 bg-transparent relative overflow-hidden" id="faq">
      {/* No blurs for performance */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(2,132,199,0.05)_0%,_transparent_70%)] pointer-events-none"></div>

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

        <div className="max-w-3xl w-full mx-auto space-y-4">
          {faqs.map((faq, idx) => (
            <div className="reveal w-full" style={{ "--reveal-delay": `${idx * 0.1}s` } as any} key={idx}>
              <details className="faqItem faqNeoItem bg-white border border-slate-200 rounded-2xl overflow-hidden group shadow-sm w-full">
                <summary className="p-6 text-base sm:text-lg font-bold text-slate-900 cursor-pointer list-none flex justify-between items-center group-hover:bg-slate-50 transition-colors w-full text-center sm:text-start" dir={isEnglish ? 'ltr' : 'rtl'}>
                  {isEnglish ? faq.qEn : faq.qAr}
                </summary>
                <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100 pt-4 mt-2 mx-6 font-medium text-center sm:text-start" dir={isEnglish ? 'ltr' : 'rtl'}>
                  {isEnglish ? faq.aEn : faq.aAr}
                </div>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}