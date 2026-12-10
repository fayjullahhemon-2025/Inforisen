import Link from "next/link"
import {
  ArrowUpRight,
  ClipboardList,
  PackageCheck,
  Ticket,
  Users,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

// 4-point star sparkle decoration matching the background stars in the design
function SparkleStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
    </svg>
  )
}

// 3-person group outline icon for "Total Active Users"
function ActiveUsersIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="7" r="2.75" />
      <path d="M7.5 19v-1.2a4.5 4.5 0 0 1 9 0V19" />
      <circle cx="5.5" cy="9" r="2" />
      <path d="M2.5 18.5v-.8a3.2 3.2 0 0 1 4.5-2.9" />
      <circle cx="18.5" cy="9" r="2" />
      <path d="M21.5 18.5v-.8a3.2 3.2 0 0 0-4.5-2.9" />
    </svg>
  )
}

// Gear inside circular cycle arrows icon for "Total Services"
function ServicesIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="2.4" />
      <path d="M12 7.2v1.2M12 15.6v1.2M7.2 12h1.2M15.6 12h1.2M8.6 8.6l.85.85M14.55 14.55l.85.85M15.4 8.6l-.85.85M9.45 14.55l-.85.85" />
      <path d="M4.5 11.5A7.5 7.5 0 0 1 17 6.4" />
      <path d="M19.5 12.5A7.5 7.5 0 0 1 7 17.6" />
      <path d="M17.2 4.2v2.4h-2.4" />
      <path d="M6.8 19.8v-2.4h2.4" />
    </svg>
  )
}

type GlowPosition = "bottom-right" | "bottom-left" | "top-right"

// Triangular corner spotlight configuration (clipPath triangle + directional gradient)
const cornerTriangles: Record<
  GlowPosition,
  { clipPath: string; gradient: string }
> = {
  "bottom-right": {
    clipPath: "polygon(20% 100%, 100% 12%, 100% 100%)",
    gradient:
      "bg-gradient-to-tl from-[#e86b24]/60 via-[#c9571c]/30 to-transparent",
  },
  "bottom-left": {
    clipPath: "polygon(0% 12%, 80% 100%, 0% 100%)",
    gradient:
      "bg-gradient-to-tr from-[#e86b24]/60 via-[#c9571c]/30 to-transparent",
  },
  "top-right": {
    clipPath: "polygon(20% 0%, 100% 0%, 100% 88%)",
    gradient:
      "bg-gradient-to-bl from-[#e86b24]/60 via-[#c9571c]/30 to-transparent",
  },
}

// Shared glossy orange button style with crisp light border
const orangeCtaClasses =
  "gap-2 rounded-[10px] border-[1.5px] border-[#ffd6bc]/90 bg-gradient-to-b from-[#ff9b57] via-[#fb782c] to-[#ec5818] font-medium text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.65),0_0_24px_rgba(249,115,22,0.65)] hover:from-[#ffa76b] hover:via-[#fc853d] hover:to-[#f06526]"

const stats = [
  {
    label: "Total Active Users",
    value: "13,485",
    glow: "bottom-right" as GlowPosition,
    icon: ActiveUsersIcon,
  },
  {
    label: "Total Services",
    value: "4,298",
    glow: "bottom-left" as GlowPosition,
    icon: ServicesIcon,
  },
  {
    label: "Total Users",
    value: "13,590",
    glow: "bottom-right" as GlowPosition,
    icon: Users,
  },
  {
    label: "Total Orders",
    value: "13,90,199",
    glow: "bottom-left" as GlowPosition,
    icon: ClipboardList,
  },
  {
    label: "Total Completed Orders",
    value: "11,09,869",
    glow: "top-right" as GlowPosition,
    icon: PackageCheck,
  },
  {
    label: "Total Ticket",
    value: "10,561",
    glow: "bottom-left" as GlowPosition,
    icon: Ticket,
  },
]

export function PlatformStatsSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-zinc-50 py-16 sm:py-24 dark:bg-[#050404]"
    >
      {/* Left triangular orange beam (blur on outer wrapper so clipPath edges feather smoothly) */}
      <div className="pointer-events-none absolute top-[56%] left-0 h-[500px] w-[360px] -translate-y-1/2 blur-[48px] sm:w-[500px]">
        <div
          style={{
            clipPath: "polygon(0% 0%, 95% 44%, 95% 56%, 0% 100%)",
          }}
          className="size-full bg-gradient-to-r from-[#d96b27]/50 via-[#c4591c]/25 to-transparent"
        />
      </div>

      {/* Right triangular orange beam (mirrored inward) */}
      <div className="pointer-events-none absolute top-[56%] right-0 h-[500px] w-[360px] -translate-y-1/2 -scale-x-100 blur-[48px] sm:w-[500px]">
        <div
          style={{
            clipPath: "polygon(0% 0%, 95% 44%, 95% 56%, 0% 100%)",
          }}
          className="size-full bg-gradient-to-r from-[#d96b27]/50 via-[#c4591c]/25 to-transparent"
        />
      </div>

      {/* Decorative 4-point sparkles */}
      <SparkleStar className="pointer-events-none absolute top-[5%] left-[52%] size-3 text-[#c6713d]/70" />
      <SparkleStar className="pointer-events-none absolute top-[15%] right-[3%] size-2.5 text-[#c6713d]/60" />
      <SparkleStar className="pointer-events-none absolute top-[28%] left-[6%] size-3.5 text-[#c6713d]/70" />
      <SparkleStar className="pointer-events-none absolute top-[32%] right-[12%] size-3 text-[#c6713d]/55" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left Headline & Right Description + CTA */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="relative lg:col-span-6">
            <div className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-100 px-4 py-1.5 text-xs font-medium text-zinc-700 dark:border-white/15 dark:bg-white/[0.07] dark:text-zinc-300">
              Global Leader in SMM
            </div>

            <p className="mt-5 text-xl font-semibold tracking-tight text-[#e27a3b] sm:text-2xl">
              #1 Global Growth Platform
            </p>

            <h2 className="mt-2 font-mono text-2xl leading-[1.35] font-medium tracking-tight text-zinc-900 sm:text-[1.75rem] lg:text-[2rem] dark:text-white">
              Join us today, and let&apos;s take
              <br className="hidden sm:inline" /> your social media expertise
              <br className="hidden sm:inline" /> to the next level!
            </h2>

            {/* Subtle sparkle under the headline */}
            <SparkleStar className="pointer-events-none mt-2 ml-[42%] size-8 text-[#a35b32]/65" />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-5">
            <p className="text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
              We started as a wholesale SMM panel built for resellers. We grew
              into a platform trusted by creators, agencies, and brands across
              20+ countries, with one dashboard, fast delivery, and pricing that
              actually leaves room for profit.
            </p>

            <div className="relative mt-6 inline-block">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link href="#contact" />}
                className={`h-10 px-6 text-xs ${orangeCtaClasses}`}
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="size-3.5" />
              </Button>
              <SparkleStar className="pointer-events-none absolute -bottom-3 left-1/2 size-4 -translate-x-1/2 text-[#a35b32]/65" />
            </div>
          </div>
        </div>

        {/* Stat Cards: 4 on top row, 2 centered on bottom row */}
        <div className="mt-14 flex flex-wrap justify-center gap-4 sm:mt-16 sm:gap-5">
          {stats.map((stat) => {
            const Icon = stat.icon
            const triangle = cornerTriangles[stat.glow]

            return (
              <Card
                key={stat.label}
                className="relative w-full rounded-xl border border-zinc-200 bg-white py-0 ring-0 transition-transform duration-200 hover:-translate-y-0.5 sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)] dark:border-white/10 dark:bg-[#171515]"
              >
                {/* Triangular corner spotlight (blur on parent so clipPath edges stay soft) */}
                <div className="pointer-events-none absolute inset-0 blur-[14px]">
                  <div
                    style={{ clipPath: triangle.clipPath }}
                    className={`size-full ${triangle.gradient}`}
                  />
                </div>

                <CardContent className="relative z-10 flex flex-col items-center justify-center px-6 py-8 text-center">
                  <Icon className="size-8 stroke-[1.6] text-[#e57a35]" />
                  <p className="mt-3.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 text-2xl font-bold tracking-tight text-[#e87938]">
                    {stat.value}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Bottom Centered CTA Button */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href="#service" />}
            className={`h-11 min-w-[205px] px-8 text-sm ${orangeCtaClasses}`}
          >
            <span>Starting Prices</span>
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
