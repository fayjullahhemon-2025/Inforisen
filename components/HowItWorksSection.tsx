import Link from "next/link"
import { ArrowUpRight, Lock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

type Step = {
  roman: string
  title: string
  description: string
  buttonLabel: string
  href: string
  highlighted?: boolean
}

const steps: Step[] = [
  {
    roman: "I",
    title: "Sign Up",
    description:
      "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    buttonLabel: "Sign Up Now",
    href: "#signup",
    highlighted: true,
  },
  {
    roman: "II",
    title: "Add Funds",
    description:
      "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    buttonLabel: "Check Payment Methods",
    href: "#payment-methods",
  },
  {
    roman: "III",
    title: "Browse Our Services",
    description:
      "4,562+ services across 12 platforms — find the right service for your campaign.",
    buttonLabel: "Check Our Service",
    href: "#service",
  },
  {
    roman: "IV",
    title: "Place Your Order",
    description:
      "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
    buttonLabel: "Sign Up Now",
    href: "#signup",
  },
  {
    roman: "V",
    title: "Get Result",
    description:
      "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    buttonLabel: "Sign Up Now",
    href: "#signup",
  },
]

// Shared glossy orange button style with crisp light border
const orangeCtaClasses =
  "gap-2 rounded-[10px] border-[1.5px] border-[#ffd6bc]/90 bg-gradient-to-b from-[#ff9b57] via-[#fb782c] to-[#ec5818] font-medium text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.65),0_0_22px_rgba(249,115,22,0.55)] hover:from-[#ffa76b] hover:via-[#fc853d] hover:to-[#f06526]"

// Subtle repeating circle grid pattern inside dark step cards
const cardDotPattern = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='12' cy='12' r='10' fill='rgba(255,255,255,0.035)'/%3E%3C/svg%3E")`,
}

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

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-zinc-50 py-16 sm:py-24 dark:bg-[#040404]"
    >
      {/* Subtle warm ambient globe glow behind the step cards */}
      <div className="pointer-events-none absolute top-[54%] left-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/10 blur-[100px] dark:bg-[#9e4716]/20" />

      {/* Faint orbital rings & nodes behind the grid */}
      <svg
        viewBox="0 0 800 520"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-[56%] left-1/2 w-[780px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-20 dark:opacity-35"
      >
        <circle
          cx="400"
          cy="260"
          r="210"
          stroke="#9a4a1e"
          strokeWidth="0.75"
          strokeDasharray="4 6"
        />
        <circle
          cx="400"
          cy="260"
          r="150"
          stroke="#9a4a1e"
          strokeWidth="0.75"
          strokeDasharray="3 5"
        />
        <circle cx="218" cy="175" r="5" fill="#c25e27" />
        <circle cx="602" cy="300" r="6" fill="#c25e27" />
        <circle cx="340" cy="445" r="4" fill="#c25e27" />
      </svg>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Top Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          {/* 3-star sparkle ornament */}
          <div className="mb-2 flex items-center justify-center gap-2 text-zinc-700 dark:text-white/90">
            <SparkleStar className="size-2 opacity-60" />
            <SparkleStar className="size-4" />
            <SparkleStar className="size-2 opacity-60" />
          </div>

          <div className="inline-flex items-center rounded-full border border-orange-500/35 bg-orange-500/10 px-4 py-1 text-[11px] font-medium text-orange-700 dark:border-[#7c4322]/70 dark:bg-[#1a110b] dark:text-[#e5894f]">
            How does SMM Panel Work?
          </div>

          <h2 className="mt-4 font-mono text-2xl leading-[1.35] font-medium tracking-tight text-zinc-900 sm:text-[1.75rem] dark:text-white">
            Want To Start Placing Orders On Our Panel?
            <span className="block text-[#e87938]">
              Follow These Easy Steps.
            </span>
          </h2>
        </div>

        {/* 5 Step Cards (2 columns on md+, 1 column on mobile) */}
        <div className="mt-12 grid gap-x-8 gap-y-6 pl-3 md:grid-cols-2 md:pl-0">
          {steps.map((step) => (
            <Card
              key={step.roman}
              className="relative overflow-visible rounded-xl border border-zinc-200 bg-white py-0 ring-0 transition-colors hover:border-orange-500/40 dark:border-[#7c4322]/45 dark:bg-[#141212]/95 dark:hover:border-[#9e572d]/75"
            >
              {/* Subtle repeating circle texture fading softly toward the left */}
              <div
                style={cardDotPattern}
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl [mask-image:linear-gradient(to_left,black_35%,transparent_92%)]"
              />

              {/* Orange Roman Numeral Badge overlapping the left border */}
              <div className="absolute top-6 -left-3.5 z-20 flex size-7 items-center justify-center rounded-[5px] border border-[#ffd6bc]/65 bg-gradient-to-b from-[#ff8f45] to-[#d94d14] font-serif text-xs font-semibold text-white shadow-[0_0_12px_rgba(249,115,22,0.45)]">
                {step.roman}
              </div>

              <CardContent className="relative z-10 flex flex-col items-start py-6 pr-6 pl-8">
                <h3 className="text-base font-semibold tracking-tight text-zinc-900 sm:text-lg dark:text-white">
                  {step.title}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {step.description}
                </p>

                <div className="mt-5">
                  {step.highlighted ? (
                    <Button
                      size="default"
                      nativeButton={false}
                      render={<Link href={step.href} />}
                      className={`h-9 px-5 text-xs ${orangeCtaClasses}`}
                    >
                      <Lock className="size-3.5" />
                      <span>{step.buttonLabel}</span>
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="default"
                      nativeButton={false}
                      render={<Link href={step.href} />}
                      className="h-9 rounded-lg border border-orange-500/40 bg-transparent px-5 text-xs font-medium text-orange-700 hover:bg-orange-500/10 hover:text-orange-800 dark:border-[#7c4322]/80 dark:bg-transparent dark:text-[#d9844e] dark:hover:border-orange-500/70 dark:hover:bg-orange-500/10 dark:hover:text-white"
                    >
                      {step.buttonLabel}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Centered CTA Button */}
        <div className="mt-10 flex justify-center">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href="#signup" />}
            className={`h-10 px-6 text-xs sm:text-sm ${orangeCtaClasses}`}
          >
            <span>Get Started</span>
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
