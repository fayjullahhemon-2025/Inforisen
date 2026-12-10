"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"

type Platform = {
  id: string
  name: string
  description: string
  iconSrc?: string
  badgeBg?: string
  badgeText?: string
  row: 1 | 2
}

const platforms: Platform[] = [
  {
    id: "facebook",
    name: "Facebook",
    row: 1,
    iconSrc: "/images/fb.png",
    description:
      "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
  },
  {
    id: "instagram",
    name: "Instagram",
    row: 1,
    iconSrc: "/images/insta.png",
    description:
      "Boost your Instagram presence with targeted followers, reels views, story engagement, and authentic likes. Built for creators, brands, and resellers looking for consistent quality, fast start times, and safe account growth.",
  },
  {
    id: "youtube",
    name: "YouTube",
    row: 1,
    badgeBg: "bg-red-600",
    badgeText: "▶",
    description:
      "Grow your YouTube channel faster with high-retention views, watch hours, subscribers, and video likes. Designed to support monetization goals and stronger organic discovery across every niche.",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    row: 1,
    iconSrc: "/images/linkedin.png",
    description:
      "Strengthen your B2B authority and professional reach with LinkedIn page followers, post impressions, and engagement services tailored for founders, agencies, and growing teams.",
  },
  {
    id: "x",
    name: "X (Twitter)",
    row: 1,
    badgeBg: "bg-zinc-900 border border-white/20",
    badgeText: "𝕏",
    description:
      "Amplify real-time conversations and trending topics on X with reliable followers, reposts, likes, and impressions delivered steadily with full dashboard tracking.",
  },
  {
    id: "tiktok",
    name: "TikTok",
    row: 1,
    iconSrc: "/images/tiktok.png",
    description:
      "Get your short-form videos onto more For You feeds with fast TikTok views, followers, likes, and shares priced for creators and high-volume SMM resellers.",
  },
  {
    id: "telegram",
    name: "Telegram",
    row: 2,
    iconSrc: "/images/telegram.png",
    description:
      "Scale Telegram channels and communities effortlessly with real-looking members, post views, and reactions delivered with reliable speed and transparent pricing.",
  },
  {
    id: "spotify",
    name: "Spotify",
    row: 2,
    iconSrc: "/images/spotify.png",
    description:
      "Increase track plays, monthly listeners, playlist followers, and saves on Spotify so artists and labels can build momentum around every new release.",
  },
  {
    id: "soundcloud",
    name: "Sound Cloud",
    row: 2,
    badgeBg: "bg-orange-500",
    badgeText: "☁",
    description:
      "Drive authentic plays, reposts, likes, and followers on SoundCloud to help independent artists and producers stand out in crowded audio feeds.",
  },
  {
    id: "threads",
    name: "Threads",
    row: 2,
    badgeBg: "bg-zinc-800 border border-white/20",
    badgeText: "@",
    description:
      "Build early momentum on Threads with steady followers, likes, and reposts that keep your brand active and visible in Meta's fast-growing text network.",
  },
  {
    id: "discord",
    name: "Discord",
    row: 2,
    badgeBg: "bg-indigo-600",
    badgeText: "D",
    description:
      "Grow active Discord servers for Web3, gaming, and creator communities with online/offline members and server boosts managed from one panel.",
  },
  {
    id: "traffic",
    name: "Traffic",
    row: 2,
    badgeBg: "bg-sky-500",
    badgeText: "↗",
    description:
      "Send geo-targeted website visitors and referral traffic to landing pages, blogs, and e-commerce stores starting at wholesale rates.",
  },
  {
    id: "shopee",
    name: "Shopee",
    row: 2,
    badgeBg: "bg-orange-600",
    badgeText: "S",
    description:
      "Improve storefront credibility and product visibility on Shopee with shop followers, product likes, and engagement tailored for online sellers.",
  },
]

// Shared glossy orange button & active tab style with crisp light border
const orangeCtaClasses =
  "gap-2 rounded-[10px] border-[1.5px] border-[#ffd6bc]/90 bg-gradient-to-b from-[#ff9b57] via-[#fb782c] to-[#ec5818] font-medium text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.65),0_0_22px_rgba(249,115,22,0.55)] hover:from-[#ffa76b] hover:via-[#fc853d] hover:to-[#f06526]"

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

function TabIcon({ platform }: { platform: Platform }) {
  if (platform.iconSrc) {
    return (
      <Image
        src={platform.iconSrc}
        alt=""
        width={18}
        height={18}
        className="size-4.5 shrink-0 rounded-full object-contain"
      />
    )
  }

  return (
    <span
      className={`flex size-4.5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white ${platform.badgeBg}`}
    >
      {platform.badgeText}
    </span>
  )
}

export function ServicesSection() {
  const [selectedId, setSelectedId] = useState("facebook")

  const activePlatform =
    platforms.find((item) => item.id === selectedId) ?? platforms[0]

  const row1Platforms = platforms.filter((item) => item.row === 1)
  const row2Platforms = platforms.filter((item) => item.row === 2)

  return (
    <section
      id="service"
      className="relative overflow-hidden bg-white py-16 sm:py-24 dark:bg-[#080707]"
    >
      {/* Subtle dark ambient radial texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(234,88,12,0.08),transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top Centered Heading Block */}
        <div className="mx-auto max-w-3xl text-center">
          {/* 3-star sparkle ornament */}
          <div className="mb-2 flex items-center justify-center gap-2 text-zinc-700 dark:text-white/90">
            <SparkleStar className="size-2 opacity-60" />
            <SparkleStar className="size-4" />
            <SparkleStar className="size-2 opacity-60" />
          </div>

          <div className="inline-flex items-center rounded-full border border-orange-500/35 bg-orange-500/10 px-4 py-1 text-[11px] font-medium text-orange-700 dark:border-[#7c4322]/70 dark:bg-[#1a110b] dark:text-[#e5894f]">
            SMM Panel Services
          </div>

          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl lg:text-[2rem] dark:text-white">
            Our Affordable{" "}
            <span className="text-[#e87938]">SMM Panel Services</span> for Your
            Brand Success
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-zinc-600 sm:text-[13px] dark:text-zinc-400">
            Our social media marketing panel services cover every major platform
            at prices starting at $0.01. Resellers, creators, and businesses use
            our panel to grow their follower base, increase engagement, and
            drive conversions without overspending on social media marketing.
          </p>
        </div>

        {/* Platform Filter Tabs (Row 1 = 6 equal cols, Row 2 = 7 equal cols, flush with card width) */}
        <div className="mt-9 space-y-3">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {row1Platforms.map((platform) => {
              const isActive = platform.id === activePlatform.id
              return (
                <button
                  key={platform.id}
                  type="button"
                  onClick={() => setSelectedId(platform.id)}
                  className={`inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 px-3 text-xs font-medium whitespace-nowrap transition-all ${isActive
                    ? orangeCtaClasses
                    : "rounded-[10px] border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-orange-500/45 hover:text-zinc-950 dark:border-[#6e3d21]/60 dark:bg-[#111010] dark:text-zinc-300 dark:hover:border-orange-500/60 dark:hover:text-white"
                    }`}
                >
                  <TabIcon platform={platform} />
                  <span>{platform.name}</span>
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            {row2Platforms.map((platform) => {
              const isActive = platform.id === activePlatform.id
              return (
                <button
                  key={platform.id}
                  type="button"
                  onClick={() => setSelectedId(platform.id)}
                  className={`inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 px-2.5 text-xs font-medium whitespace-nowrap transition-all ${isActive
                    ? orangeCtaClasses
                    : "rounded-[10px] border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-orange-500/45 hover:text-zinc-950 dark:border-[#6e3d21]/60 dark:bg-[#111010] dark:text-zinc-300 dark:hover:border-orange-500/60 dark:hover:text-white"
                    }`}
                >
                  <TabIcon platform={platform} />
                  <span>{platform.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Featured Platform Showcase Card */}
        <div className="mt-7 overflow-hidden rounded-2xl border border-orange-500/30 bg-zinc-50 shadow-lg dark:border-[#7c4322]/60 dark:bg-[#0e0d0d]">
          <div className="grid items-center gap-4 lg:grid-cols-12">
            {/* Left Side: Layered Visual Collage */}
            <div className="relative mx-auto h-[300px] w-full max-w-[400px] sm:h-[350px] lg:col-span-6">
              {/* Orange rounded backdrop card behind person */}
              <div className="pointer-events-none absolute bottom-0 left-[46%] z-0 h-[185px] w-[240px] -translate-x-1/2 rounded-t-2xl bg-gradient-to-br from-[#ff7b1c] via-[#ef5b14] to-[#a8380b] shadow-[0_0_50px_rgba(249,115,22,0.3)] sm:h-[210px] sm:w-[270px]" />

              {/* Heart notification bubble (top-left, behind person) */}
              <div className="pointer-events-none absolute top-[15%] left-[6%] z-10 w-[104px] -rotate-12 drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)] sm:top-[13%] sm:left-[7%] sm:w-[122px]">
                <Image
                  src="/images/love.png"
                  alt="Social engagement heart"
                  width={1024}
                  height={1024}
                  className="h-auto w-full object-contain"
                />
              </div>

              {/* 3D Facebook disc (top-right, behind person & laptop) */}
              <div className="pointer-events-none absolute top-[11%] right-[4%] z-10 w-[132px] rotate-6 drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)] sm:top-[10%] sm:right-[3%] sm:w-[158px]">
                <Image
                  src="/images/fbSocial.png"
                  alt="Facebook 3D icon"
                  width={2337}
                  height={2378}
                  className="h-auto w-full object-contain"
                />
              </div>

              {/* Person holding laptop (center-left foreground) */}
              <div className="pointer-events-none absolute bottom-0 left-[42%] z-20 w-[198px] -translate-x-1/2 sm:w-[230px]">
                <Image
                  src="/images/person2.png"
                  alt="Representative with laptop"
                  width={832}
                  height={1248}
                  className="h-auto w-full object-contain"
                />
              </div>

              {/* Target with arrow (bottom-left foreground, sized/offset to compensate for PNG transparent padding) */}
              <div className="pointer-events-none absolute -bottom-6 left-0 z-30 w-[148px] drop-shadow-[0_12px_22px_rgba(0,0,0,0.45)] sm:-bottom-8 sm:left-[1%] sm:w-[174px]">
                <Image
                  src="/images/target.png"
                  alt="Targeted marketing"
                  width={1024}
                  height={1024}
                  className="h-auto w-full -scale-x-100 object-contain"
                />
              </div>

              {/* 3D Orange & White Rocket (bottom-right foreground, sized to compensate for PNG horizontal padding) */}
              <div className="pointer-events-none absolute -right-2 -bottom-2 z-30 w-[124px] drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)] sm:-right-1 sm:-bottom-2.5 sm:w-[148px]">
                <Image
                  src="/images/rocket.png"
                  alt="Fast growth rocket"
                  width={1024}
                  height={1024}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

            {/* Right Side: Platform Title, Copy, and Service Button */}
            <div className="px-6 pb-8 text-center sm:px-10 lg:col-span-6 lg:py-12 lg:pl-2 lg:text-left">
              <h3 className="text-xl font-semibold tracking-tight text-[#e27a3b] sm:text-2xl">
                Best SMM Panel for {activePlatform.name}
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-zinc-600 sm:text-sm lg:mx-0 dark:text-zinc-300">
                {activePlatform.description}
              </p>

              <div className="mt-6 flex justify-center lg:justify-start">
                <Button
                  size="lg"
                  nativeButton={false}
                  render={<Link href={`#service-${activePlatform.id}`} />}
                  className={`h-10 px-6 text-xs ${orangeCtaClasses}`}
                >
                  <span>Our {activePlatform.name} Service</span>
                  <ArrowUpRight className="size-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Centered CTA Button */}
        <div className="mt-10 flex justify-center">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href="#pricing" />}
            className={`h-11 px-7 text-xs sm:text-sm ${orangeCtaClasses}`}
          >
            <span>View More Services &amp; Prices</span>
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
