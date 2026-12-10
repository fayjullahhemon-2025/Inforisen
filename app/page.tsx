import { AdvantagesSection } from "@/components/AdvantagesSection"
import { AffiliateSection } from "@/components/AffiliateSection"
import { BlogSection } from "@/components/BlogSection"
import { CountriesSection } from "@/components/CountriesSection"
import { FaqSection } from "@/components/FaqSection"
import { Footer } from "@/components/Footer"
import { HeroSection } from "@/components/HeroSection"
import { HowItWorksSection } from "@/components/HowItWorksSection"
import { KeyFeaturesSection } from "@/components/KeyFeaturesSection"
import { Navbar } from "@/components/Navbar"
import { PaymentGatewaysSection } from "@/components/PaymentGatewaysSection"
import { PaymentMethodsSection } from "@/components/PaymentMethodsSection"
import { PlatformStatsSection } from "@/components/PlatformStatsSection"
import { ServicesSection } from "@/components/ServicesSection"
import { StorySection } from "@/components/StorySection"
import { TestimonialsSection } from "@/components/TestimonialsSection"
import { WhoCanBenefitSection } from "@/components/WhoCanBenefitSection"
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection"

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#050404] dark:text-white">
      <Navbar />
      <main>
        <HeroSection />
        <PlatformStatsSection />
        <ServicesSection />
        <HowItWorksSection />
        <PaymentMethodsSection />
        <KeyFeaturesSection />
        <StorySection />
        <AdvantagesSection />
        <WhoCanBenefitSection />
        <AffiliateSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <CountriesSection />
        <FaqSection />
        <BlogSection />
        <PaymentGatewaysSection />
      </main>
      <Footer />
    </div>
  )
}
