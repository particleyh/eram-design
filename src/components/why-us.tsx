import type { CSSProperties } from 'react';

const terminalLinesAr = [
  "> تهيئة مشروع النظام...",
  "> حالة النظام: مستقر",
  "> جلب المتطلبات التقنية...",
  "> تم استلام المتطلبات. جاري التحليل...",
  "> بناء هيكل قواعد البيانات...",
  "> تجميع واجهات الاستخدام (Front-end)...",
  "> برمجة الوظائف الخلفية (APIs)...",
  "> تشغيل الفحوصات الأمنية والأداء...",
  "> نجاح 100%: النظام جاهز",
  "> جاري النشر على الخوادم الحية...",
  "> تم الإطلاق بنجاح."
];

const terminalLinesEn = [
  "> INITIALIZING PROJECT...",
  "> SYSTEM.STATUS: OK",
  "> FETCHING REQUIREMENTS...",
  "> REQUIREMENTS RECEIVED. ANALYZING...",
  "> STRUCTURING DATABASE SCHEMA...",
  "> COMPILING FRONTEND ASSETS...",
  "> BUILDING API ENDPOINTS...",
  "> RUNNING AUTOMATED TESTS...",
  "> ALL TESTS PASSED: 100% COVERAGE",
  "> DEPLOYING TO PRODUCTION...",
  "> PROJECT LIVE. READY FOR USERS."
];

export default function WhyUs({ locale = 'ar' }: { locale?: 'ar' | 'en' }) {
  const isEnglish = locale === 'en';

  const t = {
    badge: isEnglish ? 'Workflow' : 'طريقة العمل',
    title: isEnglish ? 'Execution & Launch Steps' : 'خطوات التنفيذ والإطلاق',
    desc: isEnglish ? 'We follow a clear engineering methodology to turn your idea into a complete digital system.' : 'نتبع منهجية هندسية واضحة تضمن تحويل فكرتك إلى نظام رقمي متكامل يعمل بكفاءة.',
    terminalHdr: isEnglish ? 'Execution_Path' : 'مسار_التنفيذ',
  };
  const lines = isEnglish ? terminalLinesEn : terminalLinesAr;

  const steps = [
    {
      num: '01',
      titleAr: 'المتطلبات والتحليل',
      titleEn: 'Requirements & Analysis',
      descAr: 'نجلس معك لفهم فكرتك، وتحليل السوق، وتحديد الميزات والمتطلبات التقنية الدقيقة.',
      descEn: 'We meet to understand your idea, analyze the market, and accurately define the technical specs.',
      color: 'primary'
    },
    {
      num: '02',
      titleAr: 'الهيكل والمحتوى',
      titleEn: 'Structure & Flow',
      descAr: 'نبني هيكل قواعد البيانات وخريطة الموقع وتدفق المستخدم لضمان تجربة سلسة.',
      descEn: 'We build the database schema, sitemap, and User Flow to guarantee a smooth experience.',
      color: 'secondary'
    },
    {
      num: '03',
      titleAr: 'التصميم والتطوير',
      titleEn: 'Design & Development',
      descAr: 'تصميم واجهات مستقبلية جذابة، تليها عملية التطوير الفعلي باستخدام أحدث التقنيات.',
      descEn: 'Designing futuristic UIs, followed by actual development using cutting-edge tech.',
      color: 'accent-pink'
    },
    {
      num: '04',
      titleAr: 'الاختبار والإطلاق',
      titleEn: 'Testing & Launch',
      descAr: 'فحص شامل للأداء والسرعة، ثم الإطلاق الرسمي وتسليم المشروع مع الدعم الفني.',
      descEn: 'Comprehensive speed & security testing, followed by the official launch and tech support.',
      color: 'green-500'
    }
  ];

  return (
    <section className="section py-16 lg:py-24 bg-white relative overflow-hidden" id="why-us">
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full" dir={isEnglish ? 'ltr' : 'rtl'}>
          
          {/* Left Column: The 4 Workflow Steps */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-start w-full">
            <div className="reveal mb-12 flex flex-col items-center lg:items-start w-full" style={{ "--reveal-delay": "0s" } as CSSProperties}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-mono text-xs tracking-widest uppercase mb-6 shadow-sm mx-auto lg:mx-0">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
                {t.badge}
              </div>
              <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-6 leading-tight drop-shadow-sm w-full text-center lg:text-start">{t.title}</h2>
              <p className="text-lg text-slate-600 w-full text-center lg:text-start">{t.desc}</p>
            </div>

            <div className="space-y-8 w-full">
              {steps.map((step, idx) => (
                <div key={idx} className="reveal flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 group w-full" style={{ "--reveal-delay": `${idx * 0.1}s` } as CSSProperties}>
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-800 font-black text-xl shadow-sm transition-all">{step.num}</div>
                  <div className="text-center sm:text-start w-full">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 w-full">{isEnglish ? step.titleEn : step.titleAr}</h3>
                    <p className="text-slate-600 leading-relaxed font-medium w-full">{isEnglish ? step.descEn : step.descAr}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Console Terminal Effect (Kept dark for terminal realism) */}
          <div className="reveal lg:h-full flex items-center justify-center w-full" style={{ "--reveal-delay": "0.3s" } as CSSProperties}>
            <div className="w-full bg-slate-900 rounded-[2rem] overflow-hidden shadow-lg border border-slate-800 relative group">
              <div className="bg-slate-950 px-6 py-4 flex items-center justify-between border-b border-slate-800 relative z-10" dir="ltr">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                </div>
                <div className="text-xs font-mono text-slate-500 tracking-wider uppercase">{t.terminalHdr}</div>
              </div>
              
              <div className="p-8 font-mono text-sm sm:text-base text-primary h-80 sm:h-96 overflow-y-auto leading-relaxed relative z-10" dir="ltr">
                {lines.map((line, i) => (
                  <div key={i} className="mb-2 opacity-90 text-left">{line}</div>
                ))}
                <div className="animate-pulse inline-block w-3 h-5 bg-primary mt-1 shadow-[0_0_10px_rgba(2,132,199,0.8)] float-left clear-both"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
