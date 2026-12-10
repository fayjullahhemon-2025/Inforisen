import { HeroSection } from "@/components/HeroSection"
import { Navbar } from "@/components/Navbar"
import { PlatformStatsSection } from "@/components/PlatformStatsSection"

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#090807] dark:text-white">
      <Navbar />
      <main>
        <HeroSection />
        <PlatformStatsSection />
      </main>
    </div>
  )
}
