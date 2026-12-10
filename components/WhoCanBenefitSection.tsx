"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Minus, Plus } from "lucide-react"

import {
  orangeCtaClasses,
  SectionPill,
  SparkleOrnaments,
} from "@/components/SectionShared"
import { Button } from "@/components/ui/button"

const audienceItems = [
  {
    title: "Digital Marketing Agencies",
    description:
      "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
  },
  {
    title: "E-commerce & Local Businesses",
    description:
      "Build instant social proof on Facebook, Instagram, and TikTok before running paid ads. Higher engagement and follower credibility improve storefront trust and help convert cold traffic into paying customers.",
  },
  {
    title: "Influencers & Content Creators",
    description:
      "Give new reels, shorts, and posts the initial momentum they need to reach wider feeds. Choose natural drip-feed delivery to keep growth steady without sudden spikes.",
  },
  {
    title: "Musicians & Artists",
    description:
      "Promote new tracks across Spotify, SoundCloud, YouTube, and TikTok with targeted plays, saves, and playlist traction so listeners discover your music faster.",
  },
  {
    title: "Startups & New Brands",
    description:
      "Launch with active, credible social profiles from day one on a lean budget. Services start at $0.01/1K so early-stage teams can test multiple channels without burning ad spend.",
  },
  {
    title: "Non-Profits & Event Organisers",
    description:
      "Expand awareness for community drives, webinars, and live events quickly across regional audiences using country-targeted promotion services.",
  },
]

export function WhoCanBenefitSection() {
  const [openIndex, setOpenIndex] = useState<number>(0)

  return (
    <section
      id="who-can-benefit"
      className="relative overflow-hidden bg-white py-16 sm:py-24 dark:bg-[#050404]"
    >
      {/* Flowing golden contour wave lines across background */}
      <svg
        viewBox="0 0 1440 500"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full opacity-20 dark:opacity-35"
      >
        {Array.from({ length: 12 }).map((_, idx) => {
          const offset = idx * 24
          return (
            <path
              key={idx}
              d={`M-80 ${120 + offset} C 260 ${40 + offset}, 520 ${280 + offset * 0.4}, 880 ${140 + offset * 0.7} C 1140 ${40 + offset}, 1300 ${210 + offset * 0.5}, 1520 ${130 + offset}`}
              stroke="#9a4b1d"
              strokeWidth="1"
            />
          )
        })}
      </svg>

      <div className="relative z-10 mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-5">
          <SparkleOrnaments align="left" />
          <SectionPill>Who can benefit</SectionPill>

          <h2 className="mt-4 font-mono text-2xl leading-[1.35] font-medium tracking-tight text-zinc-900 sm:text-[1.75rem] dark:text-white">
            <span className="text-[#e87938]">Who Can Benefit</span> From
            <span className="block">Our SMM Services?</span>
          </h2>

          <p className="mt-3 max-w-sm text-xs leading-relaxed text-zinc-600 sm:text-[13px] dark:text-zinc-400">
            From solo creators to large agencies, our panel serves anyone who
            needs faster, more reliable social media growth at a price that
            makes sense for their budget.
          </p>

          <div className="mt-6">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="#signup" />}
              className={`h-10 px-6 text-xs ${orangeCtaClasses}`}
            >
              <span>Don&apos;t Wait</span>
              <ArrowUpRight className="size-3.5" />
            </Button>
          </div>
        </div>

        {/* Right Column: Interactive Accordion */}
        <div className="space-y-1 lg:col-span-7">
          {audienceItems.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.title}
                className={`transition-all duration-200 ${
                  isOpen
                    ? "rounded-xl bg-gradient-to-br from-[#ff7828] to-[#e95515] p-5 text-white shadow-[0_12px_32px_rgba(249,115,22,0.28)] sm:p-6"
                    : "border-b border-zinc-200 px-2 py-4 dark:border-[#6e3d21]/50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                >
                  <span
                    className={`text-sm font-medium sm:text-[15px] ${
                      isOpen
                        ? "font-semibold text-white"
                        : "text-zinc-800 dark:text-zinc-200"
                    }`}
                  >
                    {item.title}
                  </span>

                  <span
                    className={`flex size-6 shrink-0 items-center justify-center rounded-[5px] transition-colors ${
                      isOpen
                        ? "bg-white text-[#e95515]"
                        : "bg-gradient-to-b from-[#ff944d] to-[#e85518] text-white"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="size-3.5 stroke-[2.5]" />
                    ) : (
                      <Plus className="size-3.5 stroke-[2.5]" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-3 pr-8 text-xs leading-relaxed text-white/95 sm:text-[13px]">
                    {item.description}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
