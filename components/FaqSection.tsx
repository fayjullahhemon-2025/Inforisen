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

const faqs = [
  {
    question: "What is an SMM panel?",
    answer:
      "An SMM panel is an online platform where you can buy social media metrics such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
  },
  {
    question: "Is my account safe? Do you need my password?",
    answer:
      "Your account stays completely safe. We never ask for your social media passwords or private login credentials—all we ever need is the public profile or post link.",
  },
  {
    question: "How fast does delivery start?",
    answer:
      "Most orders begin processing within 1 minute of placement. Each service lists its exact estimated start time and speed directly on the order page.",
  },
  {
    question: "Do you offer refills?",
    answer:
      "Yes. Eligible services include automatic or one-click refill protection right from your dashboard if any drop occurs during the guarantee window.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Every order is covered by our refund policy. If an order fails or delivers only partially, you can request a credit back to your panel balance within 12 hours.",
  },
  {
    question: "What is drip feed delivery?",
    answer:
      "Drip-feed delivery spaces out your followers, likes, or views over scheduled intervals instead of sending everything at once, creating natural-looking growth.",
  },
  {
    question: "What is the minimum order?",
    answer:
      "Services start from $0.01 per 1K with minimums as low as 100 units, and you can fund your wallet starting from just $1.",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0)

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-zinc-50 py-16 sm:py-24 dark:bg-[#050406]"
    >
      {/* Atmospheric cyberpunk/ambient magenta-to-orange backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_45%,rgba(168,85,247,0.14),transparent_55%),radial-gradient(ellipse_at_75%_65%,rgba(234,88,12,0.12),transparent_55%)]" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-5">
          <SparkleOrnaments align="left" />
          <SectionPill>Frequently Asked Question</SectionPill>

          <h2 className="mt-4 font-mono text-2xl leading-[1.35] font-medium tracking-tight text-zinc-900 sm:text-[1.75rem] dark:text-white">
            <span className="text-[#e87938]">Most Asked Questions</span>
            <span className="block">On Our SMM Panel</span>
          </h2>

          <p className="mt-3 max-w-xs text-xs leading-relaxed text-zinc-600 sm:text-[13px] dark:text-zinc-400">
            Get fast replies to some of the most asked questions about SMM
            panels.
          </p>

          <div className="mt-6">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="#contact" />}
              className={`h-10 px-6 text-xs ${orangeCtaClasses}`}
            >
              <span>Contact Us</span>
              <ArrowUpRight className="size-3.5" />
            </Button>
          </div>
        </div>

        {/* Right Column: Interactive FAQ Accordion */}
        <div className="space-y-1 lg:col-span-7">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={faq.question}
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
                    {faq.question}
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
                    {faq.answer}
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
