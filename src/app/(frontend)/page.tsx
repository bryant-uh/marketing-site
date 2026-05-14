import type { Metadata } from 'next'
import { getAllIndustries } from '@/lib/content/industries'
import { PORTAL_REGISTER_URL, TALK_TO_SALES_URL } from '@/config/siteUrls'

import { HeroSection } from './_home/HeroSection'
import { TrustBarSection } from './_home/TrustBarSection'
import { ProblemSection } from './_home/ProblemSection'
import { HowItWorksSection } from './_home/HowItWorksSection'
import { DeliveryStylesSection } from './_home/DeliveryStylesSection'
import { ComparisonTableSection } from './_home/ComparisonTableSection'
import { IndustriesSection } from './_home/IndustriesSection'
import { DifferentiatorsSection } from './_home/DifferentiatorsSection'
import { IntegrationsSection } from './_home/IntegrationsSection'
import { TestimonialsSection } from './_home/TestimonialsSection'
import { CitiesSection } from './_home/CitiesSection'
import { FaqSection } from './_home/FaqSection'
import { FinalCtaSection } from './_home/FinalCtaSection'

export const metadata: Metadata = {
  title: 'UniHop | B2B Delivery for Local Businesses',
  description:
    'Reliable last-mile delivery for restaurants, florists, retail, and more. No platform commissions. Human dispatch. Nationwide.',
}

export default async function HomePage() {
  const allIndustries = await getAllIndustries()
  const industries = allIndustries.slice(0, 8)

  return (
    <>
      <HeroSection portalRegisterHref={PORTAL_REGISTER_URL} talkToSalesHref={TALK_TO_SALES_URL} />
      <TrustBarSection />
      <ProblemSection />
      <HowItWorksSection portalRegisterHref={PORTAL_REGISTER_URL} />
      <DeliveryStylesSection />
      <ComparisonTableSection />
      <IndustriesSection industries={industries} />
      <DifferentiatorsSection />
      <IntegrationsSection talkToSalesHref={TALK_TO_SALES_URL} />
      <TestimonialsSection />
      <CitiesSection />
      <FaqSection />
      <FinalCtaSection portalRegisterHref={PORTAL_REGISTER_URL} talkToSalesHref={TALK_TO_SALES_URL} />
    </>
  )
}
