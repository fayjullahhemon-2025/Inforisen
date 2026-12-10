import Link from "next/link"
import { Lock } from "lucide-react"

import {
  orangeCtaClasses,
  SectionPill,
  SparkleOrnaments,
} from "@/components/SectionShared"
import { Button } from "@/components/ui/button"

export function StorySection() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-white py-16 sm:py-24 dark:bg-[#060505]"
    >
      {/* Subtle diagonal warm light rays in top-right */}
      <div className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[520px] bg-[radial-gradient(ellipse_at_top_right,rgba(234,88,12,0.18),transparent_65%)]" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Narrative Copy & CTA */}
        <div className="lg:col-span-6">
          <SparkleOrnaments align="left" />
          <SectionPill>SMM Panel Services Provider</SectionPill>

          <h2 className="mt-4 font-mono text-2xl font-medium tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            The Story Behind{" "}
            <span className="text-[#e87938]">Inforisen</span>
          </h2>

          <div className="mt-5 space-y-4 text-xs leading-relaxed text-zinc-600 sm:text-[13px] dark:text-zinc-300">
            <p>
              Inforisen started in 2020 after our founder experienced overpriced
              panels, frequent scams, slow delivery, and poor refunds firsthand.
              So we built what the market was missing.
            </p>
            <p>
              Today, a team of 10 runs the platform 24/7 delivering 2.4M+ orders
              across 20+ countries, including the USA, UK, India, Thailand,
              Philippines, and Nigeria. We never ask for your password or bank
              details. Our Trade License is publicly listed, and every
              transaction runs through verified payment gateways.
            </p>
            <p>
              We exist because resellers, creators, and businesses deserve a
              panel they can actually trust.
            </p>
          </div>

          <div className="mt-7">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="#signup" />}
              className={`h-10 px-6 text-xs ${orangeCtaClasses}`}
            >
              <Lock className="size-3.5" />
              <span>Sign Up for Free</span>
            </Button>
          </div>
        </div>

        {/* Right Column: Concentric Rings + Orange Bitcoin Badge */}
        <div className="relative mx-auto flex h-[340px] w-full max-w-[440px] items-center justify-center sm:h-[400px] lg:col-span-6">
          {/* Faint grid background behind rings */}
          <div
            className="pointer-events-none absolute inset-6 opacity-25 dark:opacity-45"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "34px 34px",
              maskImage:
                "radial-gradient(circle at center, black 35%, transparent 75%)",
            }}
          />

          {/* 4 Concentric Rings */}
          <div className="pointer-events-none absolute size-[350px] rounded-full border border-orange-500/15 sm:size-[400px] dark:border-[#8c4b27]/25" />
          <div className="pointer-events-none absolute size-[290px] rounded-full border border-orange-500/20 sm:size-[330px] dark:border-[#8c4b27]/35" />
          <div className="pointer-events-none absolute size-[235px] rounded-full border border-orange-500/25 sm:size-[265px] dark:border-[#8c4b27]/45" />
          <div className="pointer-events-none absolute size-[185px] rounded-full border border-orange-500/35 sm:size-[210px] dark:border-[#8c4b27]/55" />

          {/* Top-right curved swirl arrow */}
          <svg
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-8 size-12 text-[#e87938] opacity-85"
          >
            <path
              d="M52 14C44 28 32 32 24 22C19 16 26 8 32 14C37 19 30 33 14 38"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M21 31L13 38L22 43"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Bottom-left curved swirl arrow */}
          <svg
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-8 size-12 rotate-180 text-[#e87938] opacity-85"
          >
            <path
              d="M52 14C44 28 32 32 24 22C19 16 26 8 32 14C37 19 30 33 14 38"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M21 31L13 38L22 43"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Center glowing orange Bitcoin emblem */}
          <div className="relative z-10 flex size-36 items-center justify-center rounded-full bg-gradient-to-br from-[#ff8b3d] to-[#f15a16] shadow-[0_0_70px_rgba(249,115,22,0.5)] sm:size-44">
            <span className="-rotate-12 text-6xl font-bold text-white select-none sm:text-7xl">
              ₿
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
