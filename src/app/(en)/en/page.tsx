import Hero from '@/components/hero'
import Services from '@/components/services'
import Packages from '@/components/packages'
import WhyUs from '@/components/why-us'
import Stats from '@/components/stats'
import FAQ from '@/components/faq'
import ContactPanel from '@/components/contact-panel'
import Team from '@/components/team'
import CustomerBenefits from '@/components/customer-benefits'

export default function HomeEn() {
  return (
    <>
      <Hero locale="en" />
      <Team locale="en" />
      <CustomerBenefits locale="en" />
      <Stats locale="en" />
      <Services locale="en" />
      <Packages locale="en" />
      <WhyUs locale="en" />
      <FAQ locale="en" />
      <ContactPanel locale="en" />
    </>
  )
}
