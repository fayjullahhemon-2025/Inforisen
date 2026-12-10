import { Star } from "lucide-react"

import { SectionPill, SparkleOrnaments } from "@/components/SectionShared"
import { Card, CardContent } from "@/components/ui/card"

function FiveStars() {
  return (
    <div className="mt-4 flex items-center justify-center gap-1.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="size-4 fill-[#ff7828] text-[#ff7828] drop-shadow-[0_0_8px_rgba(249,115,22,0.5)]"
        />
      ))}
    </div>
  )
}

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-white py-16 sm:py-24 dark:bg-[#080504]"
    >
      {/* Radiating warm spotlight rays from center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 dark:opacity-55"
        style={{
          backgroundImage:
            "conic-gradient(from 0deg at 50% 45%, transparent 0deg, rgba(217,108,39,0.28) 18deg, transparent 36deg, rgba(217,108,39,0.22) 72deg, transparent 108deg, rgba(217,108,39,0.28) 150deg, transparent 185deg, rgba(217,108,39,0.24) 225deg, transparent 265deg, rgba(217,108,39,0.26) 315deg, transparent 360deg)",
          filter: "blur(24px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SparkleOrnaments />
          <SectionPill>Why Choose Us</SectionPill>

          <h2 className="mt-4 font-mono text-2xl font-medium tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            Why Users Choose Us?
          </h2>
        </div>

        {/* 3 Review Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* Google */}
          <Card className="rounded-xl border border-zinc-200 bg-white/90 py-0 ring-0 backdrop-blur-md dark:border-[#8c4b27]/55 dark:bg-[#161311]/85">
            <CardContent className="flex flex-col items-center justify-center px-6 py-10 text-center">
              <div className="text-3xl font-semibold tracking-tight select-none">
                <span className="text-[#4285F4]">G</span>
                <span className="text-[#EA4335]">o</span>
                <span className="text-[#FBBC05]">o</span>
                <span className="text-[#4285F4]">g</span>
                <span className="text-[#34A853]">l</span>
                <span className="text-[#EA4335]">e</span>
              </div>
              <FiveStars />
            </CardContent>
          </Card>

          {/* Trustpilot */}
          <Card className="rounded-xl border border-zinc-200 bg-white/90 py-0 ring-0 backdrop-blur-md dark:border-[#8c4b27]/55 dark:bg-[#161311]/85">
            <CardContent className="flex flex-col items-center justify-center px-6 py-10 text-center">
              <div className="flex items-center gap-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                <Star className="size-7 fill-[#00B67A] text-[#00B67A]" />
                <span>Trustpilot</span>
              </div>
              <FiveStars />
            </CardContent>
          </Card>

          {/* Facebook */}
          <Card className="rounded-xl border border-zinc-200 bg-white/90 py-0 ring-0 backdrop-blur-md dark:border-[#8c4b27]/55 dark:bg-[#161311]/85">
            <CardContent className="flex flex-col items-center justify-center px-6 py-10 text-center">
              <div className="text-3xl font-bold tracking-tight text-[#1877F2]">
                facebook
              </div>
              <FiveStars />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
