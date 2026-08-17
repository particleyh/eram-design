import Link from 'next/link'

export function SiteFooter({ locale = 'ar' }: { locale?: 'ar' | 'en' }) {
  const isEnglish = locale === 'en'

  const getFullHref = (href: string) => {
    if (!href.startsWith('#')) return href;
    const base = isEnglish ? '/en/' : '/';
    return `${base}${href}`;
  }

  return (
    <>
      <footer className="bg-slate-50 text-slate-700 py-16 border-t border-slate-200 relative overflow-hidden" dir={isEnglish ? 'ltr' : 'rtl'}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50 pointer-events-none"></div>

        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              {isEnglish ? 'Eram Design' : 'إرم ديزاين'}
            </h2>
            <p className="text-slate-600 font-medium max-w-sm leading-relaxed mb-6">
              {isEnglish 
                ? 'We design and develop corporate websites, stores, and applications with a modern interface and a technical infrastructure ready for growth.'
                : 'نصمم ونبرمج مواقع الشركات والمتاجر والتطبيقات بواجهة حديثة وبنية تقنية جاهزة للنمو والظهور والعمل على جميع الأجهزة.'}
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/eramdesign" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-primary transition-colors font-bold">GitHub</a>
              <a href="https://x.com/design_eram" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-primary transition-colors font-bold">X (Twitter)</a>
              <a href="https://www.linkedin.com/company/%D8%AA%D8%B5%D9%85%D9%8A%D9%85-%D9%85%D9%88%D8%A7%D9%82%D8%B9-%D9%88%D8%A8%D8%B1%D9%85%D8%AC%D8%A9-%D8%AA%D8%B7%D8%A8%D9%8A%D9%82%D8%A7%D8%AA-%D8%B4%D8%B1%D9%83%D8%A9-%D8%A5%D8%B1%D9%85-%D8%AF%D9%8A%D8%B2%D8%A7%D9%8A%D9%86" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-primary transition-colors font-bold">LinkedIn</a>
            </div>
          </div>
          
          <div>
            <h3 className="text-slate-900 font-black mb-6">{isEnglish ? 'Quick Links' : 'روابط سريعة'}</h3>
            <ul className="space-y-3 font-medium">
              <li><Link href={getFullHref("#services")} className="hover:text-primary transition-colors">{isEnglish ? 'Services' : 'الخدمات'}</Link></li>
              <li><Link href={getFullHref("#portfolio")} className="hover:text-primary transition-colors">{isEnglish ? 'Portfolio' : 'الأعمال'}</Link></li>
              <li><Link href={isEnglish ? "/en/articles/" : "/articles/"} className="hover:text-primary transition-colors">{isEnglish ? 'Articles' : 'المقالات'}</Link></li>
              <li><Link href={getFullHref("#contact")} className="hover:text-primary transition-colors">{isEnglish ? 'Contact' : 'تواصل معنا'}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-slate-900 font-black mb-6">{isEnglish ? 'Contact' : 'تواصل مباشر'}</h3>
            <ul className="space-y-3 font-medium">
              <li>
                <a href="https://api.whatsapp.com/send?phone=967785035794&text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors flex gap-2">
                  {isEnglish ? 'WhatsApp:' : 'واتساب:'} <span className="ltrText" dir="ltr">+967 785 035 794</span>
                </a>
              </li>
              <li>
                <a href="mailto:manager@eram-design.com" className="hover:text-primary transition-colors">manager@eram-design.com</a>
              </li>
              <li>{isEnglish ? 'Yemen - Sana\'a' : 'اليمن - صنعاء'}</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-slate-200 text-center text-slate-500 text-sm font-medium relative z-10">
          <p>© 2026 {isEnglish ? 'Eram Design. All rights reserved.' : 'شركة إرم ديزاين. جميع الحقوق محفوظة.'}</p>
        </div>
      </footer>
      
      {/* Floating WhatsApp Action Button */}
      <a 
        href="https://api.whatsapp.com/send?phone=967785035794&text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:shadow-[0_15px_40px_rgba(37,211,102,0.6)] hover:scale-110 transition-all duration-300 group"
        aria-label="تواصل عبر الواتساب"
      >
        <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
           <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
        </svg>
      </a>
    </>
  )
}
