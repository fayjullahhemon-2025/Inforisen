"use client"

import { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  Clock3,
  Cpu,
  Headphones,
  ListChecks,
  RefreshCw,
  Zap,
} from "lucide-react"

import { SectionPill, SparkleOrnaments } from "@/components/SectionShared"
import { Card, CardContent } from "@/components/ui/card"

const featureSlides = [
  [
    {
      title: "API Integration",
      icon: Cpu,
      iconColor: "text-sky-400",
      description:
        "Our SMM panel API runs on REST with JSON responses, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
    },
    {
      title: "Mass Order",
      icon: ListChecks,
      iconColor: "text-emerald-400",
      description:
        "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign, the more you order, the more you save.",
    },
    {
      title: "Drip Feed System",
      icon: Clock3,
      iconColor: "text-orange-400",
      description:
        "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
    },
  ],
  [
    {
      title: "Auto Refill Protection",
      icon: RefreshCw,
      iconColor: "text-amber-400",
      description:
        "Eligible services include built-in refill coverage directly from your dashboard. If any drop occurs within the refill window, trigger a replacement with one click—keeping your client campaigns consistent.",
    },
    {
      title: "1-Minute Order Start",
      icon: Zap,
      iconColor: "text-orange-400",
      description:
        "Most campaigns begin processing within 60 seconds of order placement. Live status indicators let you monitor pending, in-progress, and completed orders in real time.",
    },
    {
      title: "24/7 Reseller Support",
      icon: Headphones,
      iconColor: "text-sky-400",
      description:
        "Reach our dedicated support team anytime through dashboard tickets or Telegram with under-5-minute average response times for order troubleshooting and billing help.",
    },
  ],
]

export function KeyFeaturesSection() {
  const [slideIndex, setSlideIndex] = useState(0)
  const activeFeatures = featureSlides[slideIndex]

  return (
    <section
      id="features"
      className="relative overflow-hidden bg-zinc-50 py-16 sm:py-24 dark:bg-[#080605]"
    >
      {/* Subtle warm right ambient glow */}
      <div className="pointer-events-none absolute top-1/2 -right-32 size-[420px] -translate-y-1/2 rounded-full bg-orange-500/15 blur-[110px] dark:bg-[#9e4716]/25" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <SparkleOrnaments />
          <SectionPill>Key Features</SectionPill>

          <h2 className="mt-4 font-mono text-2xl font-medium tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            Key Features of{" "}
            <span className="text-[#e87938]">Our SMM Panel</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-zinc-600 sm:text-sm dark:text-zinc-400">
            From API integration to drip-feed control, every feature in our SMM
            panel is built to give resellers, creators, and agencies full
            control over how their orders run.
          </p>
        </div>

        {/* 3 Feature Cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {activeFeatures.map((feature) => {
            const Icon = feature.icon
            return (
              <Card
                key={feature.title}
                className="rounded-xl border border-zinc-200 bg-white py-0 ring-0 transition-colors hover:border-orange-500/50 dark:border-[#8c4b27]/75 dark:bg-[#1d1a19]"
              >
                <CardContent className="flex flex-col items-start p-6 sm:p-7">
                  {/* Top-left square icon badge */}
                  <div className="flex size-12 items-center justify-center rounded-xl border border-orange-500/30 bg-orange-500/10 dark:border-[#7c4322]/75 dark:bg-[#131110]">
                    <Icon className={`size-6 ${feature.iconColor}`} />
                  </div>

                  <h3 className="mt-6 text-base font-semibold text-[#e87938] sm:text-lg">
                    {feature.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 sm:text-[13px] dark:text-zinc-300">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Carousel Navigation Arrows & Progress Bars */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous features"
            onClick={() =>
              setSlideIndex(
                (prev) => (prev - 1 + featureSlides.length) % featureSlides.length
              )
            }
            className="flex size-7 cursor-pointer items-center justify-center rounded-full text-zinc-500 transition-colors hover:text-[#e87938] dark:text-zinc-400"
          >
            <ChevronLeft className="size-4" />
          </button>

          <div className="flex items-center gap-2">
            {featureSlides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Show feature page ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
                className={`h-1 cursor-pointer rounded-full transition-all ${
                  idx === slideIndex
                    ? "w-7 bg-[#e87938]"
                    : "w-3 bg-zinc-300 dark:bg-zinc-700"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next features"
            onClick={() =>
              setSlideIndex((prev) => (prev + 1) % featureSlides.length)
            }
            className="flex size-7 cursor-pointer items-center justify-center rounded-full text-zinc-500 transition-colors hover:text-[#e87938] dark:text-zinc-400"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
