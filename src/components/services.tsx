export default function Services({ locale = 'ar' }: { locale?: 'ar' | 'en' }) {
  const isEnglish = locale === 'en'

  const servicesList = [
    { title: 'تصميم مواقع الشركات', icon: '🌐', code: '01', color: '#0284c7' },
    { title: 'برمجة تطبيقات الجوال', icon: '📱', code: '02', color: '#2563eb' },
    { title: 'المتاجر الإلكترونية', icon: '🛒', code: '03', color: '#8b5cf6' },
    { title: 'لوحات التحكم والأنظمة', icon: '⚙️', code: '04', color: '#0ea5e9' },
    { title: 'تصميم UI/UX', icon: '🎨', code: '05', color: '#0284c7' },
    { title: 'تهيئة محركات البحث', icon: '🚀', code: '06', color: '#2563eb' },
    { title: 'صفحات الهبوط', icon: '🎯', code: '07', color: '#8b5cf6' },
    { title: 'أنظمة الحجز', icon: '📅', code: '08', color: '#0ea5e9' },
    { title: 'ربط API', icon: '🔗', code: '09', color: '#0284c7' },
    { title: 'الصيانة والدعم الفني', icon: '🛠️', code: '10', color: '#2563eb' }
  ]

  const servicesListEn = [
    { title: 'Corporate Websites', icon: '🌐', code: '01', color: '#0284c7' },
    { title: 'Mobile Apps', icon: '📱', code: '02', color: '#2563eb' },
    { title: 'E-commerce', icon: '🛒', code: '03', color: '#8b5cf6' },
    { title: 'Admin Panels', icon: '⚙️', code: '04', color: '#0ea5e9' },
    { title: 'UI/UX Design', icon: '🎨', code: '05', color: '#0284c7' },
    { title: 'SEO Optimization', icon: '🚀', code: '06', color: '#2563eb' },
    { title: 'Landing Pages', icon: '🎯', code: '07', color: '#8b5cf6' },
    { title: 'Booking Systems', icon: '📅', code: '08', color: '#0ea5e9' },
    { title: 'API Integration', icon: '🔗', code: '09', color: '#0284c7' },
    { title: 'Maintenance & Support', icon: '🛠️', code: '10', color: '#2563eb' }
  ]

  const activeList = isEnglish ? servicesListEn : servicesList

  return (
    <section className="section py-10 lg:py-10 bg-slate-50 relative overflow-hidden" id="services">
      
      {/* Decorative Light Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full filter blur-[100px] -z-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="reveal text-center max-w-3xl mx-auto mb-20" style={{ "--reveal-delay": "0s" } as any}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-mono text-xs tracking-widest uppercase mb-6 shadow-[0_0_15px_rgba(2,132,199,0.1)]">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
            {isEnglish ? "Our Services" : "خدماتنا"}
          </div>
          <h2 className="text-4xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight drop-shadow-sm">
             {isEnglish ? 'End-to-End Digital Solutions' : 'خدمات رقمية متكاملة'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {activeList.map((service, idx) => (
            <div 
              key={idx} 
              className="reveal relative p-6 glass-cyber rounded-2xl group hover:-translate-y-2 transition-all duration-500 flex flex-col items-start h-full cursor-pointer bg-white" 
              style={{ "--reveal-delay": `${idx * 0.05}s` } as any}
            >
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity" style={{ borderColor: service.color }}></div>
              <div className="absolute bottom-0 left-0 w-full h-[3px] opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: service.color, boxShadow: `0 0 10px ${service.color}` }}></div>
              
              <div className="flex justify-between items-center w-full mb-6 relative z-10">
                <span className="text-3xl w-14 h-14 rounded-xl flex items-center justify-center bg-slate-50 border border-slate-100 shadow-sm transition-all group-hover:bg-blue-50" aria-hidden="true" style={{ textShadow: `0 0 10px ${service.color}30` }}>
                  {service.icon}
                </span>
                <span className="text-[10px] font-mono font-bold text-slate-400 transition-colors group-hover:text-slate-700">{service.code}</span>
              </div>
              
              <div className="mt-auto relative z-10">
                <div className="text-base sm:text-lg font-black text-slate-900 leading-snug group-hover:text-primary transition-colors">
                  {service.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}