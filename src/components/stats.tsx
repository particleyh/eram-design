import { AnimatedStat } from './animated-stat'

export default function Stats({ locale = 'ar' }: { locale?: 'ar' | 'en' }) {
  const isEnglish = locale === 'en';

  const t = {
    clientsTitle: isEnglish ? 'Clients' : 'عميل',
    clientsDesc: isEnglish ? 'Companies that trusted us.' : 'شركات ومشاريع اعتمدت علينا.',
    projectsTitle: isEnglish ? 'Projects' : 'مشروع',
    projectsDesc: isEnglish ? 'Websites and apps successfully launched.' : 'مواقع وتطبيقات تم تنفيذها وتطويرها.',
    yearsTitle: isEnglish ? 'Years Experience' : 'سنة خبرة',
    yearsDesc: isEnglish ? 'Extensive practical experience.' : 'خبرة عملية ممتدة في التحسين والإطلاق.',
  };

  return (
    <section className="section py-16 lg:py-24 bg-blue-50/50 border-y border-slate-200 relative overflow-hidden" id="stats">
      {/* Lightweight background (no blur filter) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(219,234,254,0.5)_0%,_transparent_70%)] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="reveal flex flex-col items-center justify-center p-10 bg-white rounded-[2.5rem] border border-slate-100 hover:border-primary/30 transition-all duration-500 text-center group shadow-sm" style={{ "--reveal-delay": "0s" } as any}>
            <div className="text-6xl lg:text-7xl font-black text-primary mb-4 flex items-baseline justify-center group-hover:scale-110 transition-transform duration-500">
              <AnimatedStat value={120} />
            </div>
            <div className="text-xl font-black text-slate-900 mb-3 tracking-widest uppercase text-[10px] sm:text-xs text-center w-full">{t.clientsTitle}</div>
            <p className="text-slate-600 font-medium text-center">{t.clientsDesc}</p>
          </div>

          <div className="reveal flex flex-col items-center justify-center p-10 bg-white rounded-[2.5rem] border border-slate-100 hover:border-secondary/30 transition-all duration-500 text-center group shadow-sm" style={{ "--reveal-delay": "0.1s" } as any}>
            <div className="text-6xl lg:text-7xl font-black text-secondary mb-4 flex items-baseline justify-center group-hover:scale-110 transition-transform duration-500">
              <AnimatedStat value={200} />
            </div>
            <div className="text-xl font-black text-slate-900 mb-3 tracking-widest uppercase text-[10px] sm:text-xs text-center w-full">{t.projectsTitle}</div>
            <p className="text-slate-600 font-medium text-center">{t.projectsDesc}</p>
          </div>

          <div className="reveal flex flex-col items-center justify-center p-10 bg-white rounded-[2.5rem] border border-slate-100 hover:border-accent-pink/30 transition-all duration-500 text-center group shadow-sm" style={{ "--reveal-delay": "0.2s" } as any}>
            <div className="text-6xl lg:text-7xl font-black text-accent-pink mb-4 flex items-baseline justify-center group-hover:scale-110 transition-transform duration-500">
              +<AnimatedStat value={12} />
            </div>
            <div className="text-xl font-black text-slate-900 mb-3 tracking-widest uppercase text-[10px] sm:text-xs text-center w-full">{t.yearsTitle}</div>
            <p className="text-slate-600 font-medium text-center">{t.yearsDesc}</p>
          </div>

        </div>
      </div>
    </section>
  )
}
