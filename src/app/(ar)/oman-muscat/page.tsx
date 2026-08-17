import Hero from '@/components/hero'
import Services from '@/components/services'
import Packages from '@/components/packages'
import WhyUs from '@/components/why-us'
import Stats from '@/components/stats'
import FAQ from '@/components/faq'
import ContactPanel from '@/components/contact-panel'
import Team from '@/components/team'
import CustomerBenefits from '@/components/customer-benefits'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'إرم ديزاين - سلطنة عمان | تصميم مواقع وبرمجة تطبيقات في مسقط',
  description: 'فرع إرم ديزاين في سلطنة عمان، مسقط. نقدم خدمات تصميم المواقع الاحترافية، برمجة التطبيقات، وتطوير المتاجر الإلكترونية بأحدث التقنيات العالمية للشركات العمانية.',
  keywords: 'تصميم مواقع في عمان, تصميم مواقع في مسقط, برمجة تطبيقات عمان, شركة برمجة في مسقط, تطوير متاجر إلكترونية سلطنة عمان, إرم ديزاين عمان',
}

export default function OmanMuscatPage() {
  return (
    <>
      {/* Custom Hero for Oman with Muscat localization */}
      <section className="relative w-full flex flex-col items-center justify-center overflow-hidden bg-transparent pt-24 pb-12 sm:pt-32 border-b border-slate-100">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-mono text-xs tracking-widest uppercase mb-6 shadow-sm">
            فرع سلطنة عمان - مسقط
          </div>
          <h1 className="text-4xl lg:text-7xl font-black text-slate-900 mb-6 leading-tight drop-shadow-sm">
            إرم ديزاين في <span className="text-primary">مسقط</span>
          </h1>
          <p className="text-xl text-slate-600 font-medium leading-relaxed max-w-3xl mx-auto mb-10">
            نقدم حلولاً تقنية متكاملة للشركات والمؤسسات في سلطنة عمان. من تصميم المواقع الفاخرة إلى برمجة التطبيقات المعقدة، نحن شريككم في النجاح الرقمي.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://api.whatsapp.com/send?phone=967785035794&text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%20-%20%D8%B9%D9%85%D8%A7%D9%86" target="_blank" className="button primaryButton px-10 py-4 rounded-2xl font-black text-lg shadow-xl">
              ابدأ مشروعك في عمان
            </a>
            <a href="https://api.whatsapp.com/send?phone=967785035794" target="_blank" className="flex items-center gap-2 px-8 py-4 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 transition-all font-bold">
              تواصل مع فرع مسقط
            </a>
          </div>
        </div>
      </section>

      <Hero locale="ar" />
      <Team />
      
      <CustomerBenefits />
      <Stats />
      <Services locale="ar" />
      <Packages />
      <WhyUs />
      <FAQ />
      <ContactPanel />
    </>
  )
}
