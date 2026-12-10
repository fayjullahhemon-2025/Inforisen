"use client"

import { useState } from "react"
import { Star } from "lucide-react"

import { SectionPill, SparkleOrnaments } from "@/components/SectionShared"

const testimonials = [
  {
    name: "Zin Min Khant",
    role: "Business Owner",
    initials: "ZM",
    quote:
      "I've been using Inforisen's SMM panel services for a few months now, and the results blew me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: "Emily",
    role: "Social Media Influencer",
    initials: "EM",
    quote:
      "I've been using Inforisen's SMM panel services for a few months now, and the results blew me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    name: "Arif Rahman",
    role: "Agency Founder",
    initials: "AR",
    quote:
      "Our agency processes hundreds of client orders every week through the Inforisen API. Delivery starts fast, pricing leaves solid margin, and support always responds in minutes.",
  },
  {
    name: "Nadia Karim",
    role: "E-commerce Brand Lead",
    initials: "NK",
    quote:
      "Local payment support with bKash and Nagad made funding effortless. Drip-feed delivery keeps all of our brand launches looking natural and steady.",
  },
]

export function TestimonialsSection() {
  const [activePair, setActivePair] = useState(0)

  const pairCount = Math.ceil(testimonials.length / 2)
  const visibleItems = [
    testimonials[(activePair * 2) % testimonials.length],
    testimonials[(activePair * 2 + 1) % testimonials.length],
  ]

  const progressPercent = ((activePair + 1) / pairCount) * 100

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-zinc-50 py-16 sm:py-24 dark:bg-[#050404]"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <SparkleOrnaments />
          <SectionPill>Testimonials</SectionPill>

          <h2 className="mt-4 font-mono text-2xl leading-[1.35] font-medium tracking-tight text-zinc-900 sm:text-[1.75rem] dark:text-white">
            Client feedback on our
            <span className="block text-[#e87938]">
              Cheap SMM Panel Services
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-zinc-600 sm:text-[13px] dark:text-zinc-400">
            Nothing speaks louder than the voices of satisfied customers. At
            Inforisen, we pride ourselves on the positive impacts we&apos;ve
            made for our clients.
          </p>
        </div>

        {/* Speech Bubble Cards */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {visibleItems.map((item, idx) => (
            <div key={`${item.name}-${idx}`} className="flex flex-col">
              {/* Bubble Card */}
              <div className="relative rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-[#8c4b27]/60 dark:bg-[#0b0a09]">
                {/* 5-Star Pill */}
                <div className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 dark:border-white/10 dark:bg-[#191614]">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="size-3 fill-zinc-800 text-zinc-800 dark:fill-white dark:text-white"
                    />
                  ))}
                </div>

                <p className="mt-4 text-xs leading-relaxed text-zinc-600 sm:text-[13px] dark:text-zinc-300">
                  {item.quote}
                </p>

                {/* Speech Bubble Downward Pointer */}
                <div className="absolute -bottom-2 left-8 size-4 rotate-45 border-r border-b border-zinc-200 bg-white dark:border-[#8c4b27]/60 dark:bg-[#0b0a09]" />
              </div>

              {/* Author Row */}
              <div className="mt-5 flex items-center gap-3.5 pl-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-[#e87938] bg-gradient-to-br from-orange-100 to-orange-200 text-xs font-bold text-orange-900 dark:from-[#2c1a10] dark:to-[#170e09] dark:text-white">
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#e87938]">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Progress Slider */}
        <div className="mx-auto mt-12 max-w-2xl">
          <div className="relative flex h-6 items-center">
            <div className="h-[3px] w-full rounded-full bg-zinc-300 dark:bg-zinc-800" />
            <div
              style={{ width: `${progressPercent}%` }}
              className="absolute left-0 h-[3px] rounded-full bg-gradient-to-r from-emerald-400 via-amber-300 to-[#ff7828] transition-all duration-300"
            />
            <div
              style={{ left: `calc(${progressPercent}% - 8px)` }}
              className="absolute size-4 rounded-full border-2 border-indigo-400 bg-white shadow transition-all duration-300 dark:bg-[#0b0a09]"
            />
          </div>

          <div className="mt-2 flex justify-center gap-3">
            {Array.from({ length: pairCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`View testimonial group ${idx + 1}`}
                onClick={() => setActivePair(idx)}
                className={`h-1.5 cursor-pointer rounded-full transition-all ${
                  idx === activePair
                    ? "w-7 bg-[#e87938]"
                    : "w-2.5 bg-zinc-300 dark:bg-zinc-700"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
