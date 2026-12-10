import Link from "next/link"
import {
  ArrowUpRight,
  BarChart3,
  Clock,
  Coins,
  CreditCard,
  Globe2,
  Headphones,
  RotateCcw,
  Rocket,
  Star,
} from "lucide-react"

import {
  orangeCtaClasses,
  SectionPill,
  SparkleOrnaments,
} from "@/components/SectionShared"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const advantages = [
  {
    title: "High-Quality Engagements",
    icon: Star,
    iconColor: "text-amber-400",
    description:
      "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel.",
  },
  {
    title: "Wide Range of Services",
    icon: BarChart3,
    iconColor: "text-orange-400",
    description:
      "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns.",
  },
  {
    title: "User-Friendly Dashboard",
    icon: Rocket,
    iconColor: "text-sky-400",
    description:
      "Everything runs from one dashboard: add funds, place orders, track deliveries, check refills, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance.",
  },
  {
    title: "Cost-Effective SMM Services (From $0.01)",
    icon: Coins,
    iconColor: "text-emerald-400",
    description:
      "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save.",
  },
  {
    title: "10+ methods Payment Systems",
    icon: CreditCard,
    iconColor: "text-indigo-400",
    description:
      "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways.",
  },
  {
    title: "Orders start in 1 minute",
    icon: Clock,
    iconColor: "text-purple-400",
    description:
      "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard.",
  },
  {
    title: "Avg response under 5 minutes (24/7 Support)",
    icon: Headphones,
    iconColor: "text-sky-400",
    description:
      "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly; maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu.",
  },
  {
    title: "Refund Opportunity",
    icon: RotateCcw,
    iconColor: "text-amber-400",
    description:
      "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print.",
  },
  {
    title: "Country-Specific Services",
    icon: Globe2,
    iconColor: "text-emerald-400",
    description:
      "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign.",
  },
]

export function AdvantagesSection() {
  return (
    <section
      id="advantages"
      className="relative overflow-hidden bg-zinc-50 py-16 sm:py-24 dark:bg-[#060403]"
    >
      {/* Large central warm brown/orange radial glow behind the 3x3 grid */}
      <div className="pointer-events-none absolute top-[55%] left-1/2 h-[680px] w-[960px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/15 blur-[130px] dark:bg-[#8d4316]/35" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-3xl text-center">
          <SparkleOrnaments />
          <SectionPill>The Key Power</SectionPill>

          <h2 className="mt-4 font-mono text-2xl font-medium tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            Advantages of Using{" "}
            <span className="text-[#e87938]">Our Top SMM Panels Services</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-zinc-600 sm:text-[13px] dark:text-zinc-400">
            Every order you place on our platform comes backed by quality
            delivery, competitive pricing, and support that keeps your campaigns
            running without interruption.
          </p>
        </div>

        {/* 3x3 Grid of Advantage Cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item) => {
            const Icon = item.icon
            return (
              <Card
                key={item.title}
                className="rounded-xl border border-zinc-200 bg-white py-0 ring-0 transition-transform duration-200 hover:-translate-y-0.5 dark:border-[#7c4322]/45 dark:bg-gradient-to-b dark:from-[#15110e] dark:via-[#17110c] dark:to-[#331c0e]/95"
              >
                <CardContent className="flex flex-col items-start p-6">
                  <div className="flex size-10 items-center justify-center rounded-lg border border-orange-500/25 bg-orange-500/10 dark:border-white/10 dark:bg-[#241b16]">
                    <Icon className={`size-5 ${item.iconColor}`} />
                  </div>

                  <h3 className="mt-5 text-sm font-semibold text-[#e87938] sm:text-[15px]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Bottom Centered CTA */}
        <div className="mt-10 flex justify-center">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href="#service" />}
            className={`h-10 px-6 text-xs sm:text-sm ${orangeCtaClasses}`}
          >
            <span>Buy Now</span>
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
