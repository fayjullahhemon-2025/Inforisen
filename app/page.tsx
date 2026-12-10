import { HeroSection } from "@/components/HeroSection"
import { HowItWorksSection } from "@/components/HowItWorksSection"
import { Navbar } from "@/components/Navbar"
import { PlatformStatsSection } from "@/components/PlatformStatsSection"
import { ServicesSection } from "@/components/ServicesSection"

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#090807] dark:text-white">
      <Navbar />
      <main>
        <HeroSection />
        <PlatformStatsSection />
        <ServicesSection />
        <HowItWorksSection />
      </main>
    </div>
  )
}
