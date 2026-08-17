export default function ContactPanel({ locale = 'ar' }: { locale?: 'ar' | 'en' }) {
  const isEnglish = locale === 'en';

  const t = {
    badge: isEnglish ? 'Contact Us' : 'تواصل معنا',
    title: isEnglish ? 'Ready to Launch Your Project?' : 'حدثنا عن موقعك أو تطبيقك وسنقترح المسار المناسب',
    desc: isEnglish ? 'Whether you have a new idea, need a redesign, or want an app from scratch, send us the details and we will propose the best scope of work.' : 'إذا كان لديك مشروع جديد أو موقع يحتاج إعادة بناء أو تطبيق يحتاج تطويراً من البداية، أرسل لنا الفكرة وسنقترح عليك نطاق العمل الأنسب بوضوح.',
    btnWa: isEnglish ? 'WhatsApp' : 'تواصل عبر واتساب',
    btnEmail: isEnglish ? 'Email Us' : 'مراسلة عبر البريد',
    bx1Title: isEnglish ? 'WhatsApp' : 'واتساب',
    bx1Desc: isEnglish ? 'Best for quick discussions, sending initial requirements, or sharing examples of what you need.' : 'مناسب لبدء النقاش بسرعة وإرسال فكرة المشروع والمتطلبات الأولية أو أمثلة قريبة مما تحتاجه.',
    bx2Title: isEnglish ? 'Email' : 'البريد الإلكتروني',
    bx2Desc: isEnglish ? 'The best option if you want to send detailed RFPs, official documents, or feature lists.' : 'الخيار الأنسب إذا أردت إرسال تفاصيل أوفى للمشروع أو ملفات أو هيكل مبدئي أو قائمة وظائف مطلوبة.',
    bx3Title: isEnglish ? 'Location' : 'مقر العمل',
    bx3Desc: isEnglish ? 'We work with companies across Yemen and the Gulf on websites, e-commerce, apps, and systems.' : 'نعمل مع شركات ومشاريع في اليمن والخليج ضمن مواقع الشركات والمتاجر الإلكترونية والتطبيقات والأنظمة.',
    bx3Loc: isEnglish ? 'Yemen - Sana\'a' : 'اليمن - صنعاء',
  };

  return (
    <section className="section py-16 lg:py-24 bg-slate-100/50 border-t border-slate-200 relative overflow-hidden" id="contact">
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        <div className="reveal text-center max-w-3xl mx-auto mb-16 flex flex-col items-center" style={{ "--reveal-delay": "0s" } as any}>
          <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-mono text-xs tracking-widest uppercase mb-6 shadow-sm">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
            {t.badge}
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 leading-tight drop-shadow-sm text-center w-full">{t.title}</h2>
          <p className="text-lg text-slate-600 font-medium leading-relaxed text-center w-full">{t.desc}</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10 w-full">
            <a className="btn-cyber w-full sm:w-auto text-center px-10 py-4 bg-primary text-white rounded-2xl font-black shadow-md hover:scale-105 transition-all text-sm uppercase tracking-widest" href="https://api.whatsapp.com/send?phone=967785035794&text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7" target="_blank" rel="noreferrer">
              {t.btnWa}
            </a>
            <a className="w-full sm:w-auto text-center px-10 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all text-sm uppercase tracking-widest shadow-sm" href="mailto:manager@eram-design.com">
              {t.btnEmail}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 w-full" dir={isEnglish ? 'ltr' : 'rtl'}>
          <div className="reveal bg-white p-8 rounded-[2rem] border border-slate-200 hover:border-primary/50 transition-all duration-500 text-center flex flex-col items-center justify-center shadow-sm w-full" style={{ "--reveal-delay": "0s" } as any}>
            <div className="text-xl font-black text-slate-900 mb-3 text-center w-full">{t.bx1Title}</div>
            <p className="text-slate-600 mb-6 font-medium text-center w-full">{t.bx1Desc}</p>
            <a className="text-primary font-mono font-bold text-lg mt-auto text-center w-full" href="https://api.whatsapp.com/send?phone=967785035794&text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7" target="_blank" rel="noreferrer" dir="ltr">
              +967 785 035 794
            </a>
          </div>

          <div className="reveal bg-white p-8 rounded-[2rem] border border-slate-200 hover:border-secondary/50 transition-all duration-500 text-center flex flex-col items-center justify-center shadow-sm w-full" style={{ "--reveal-delay": "0.1s" } as any}>
            <div className="text-xl font-black text-slate-900 mb-3 text-center w-full">{t.bx2Title}</div>
            <p className="text-slate-600 mb-6 font-medium text-center w-full">{t.bx2Desc}</p>
            <a className="text-secondary font-bold tracking-widest mt-auto text-center w-full" href="mailto:manager@eram-design.com" target="_blank" rel="noreferrer">
              manager@eram-design.com
            </a>
          </div>

          <div className="reveal bg-white p-8 rounded-[2rem] border border-slate-200 hover:border-accent-pink/50 transition-all duration-500 text-center flex flex-col items-center justify-center shadow-sm w-full" style={{ "--reveal-delay": "0.2s" } as any}>
            <div className="text-xl font-black text-slate-900 mb-3 text-center w-full">{t.bx3Title}</div>
            <p className="text-slate-600 mb-6 font-medium text-center w-full">{t.bx3Desc}</p>
            <strong className="text-accent-pink font-bold mt-auto text-center w-full">{t.bx3Loc}</strong>
          </div>
        </div>
      </div>
    </section>
  )
}