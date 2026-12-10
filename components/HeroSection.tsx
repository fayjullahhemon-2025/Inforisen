import Image from "next/image"
import Link from "next/link"
import { Lock } from "lucide-react"

import { Button } from "@/components/ui/button"

// Social icons shown in the glassmorphic card (left-to-right order matching the design)
const socialIcons = [
  { name: "Facebook", src: "/images/fb.png" },
  { name: "Instagram", src: "/images/insta.png" },
  { name: "LinkedIn", src: "/images/linkedin.png" },
  { name: "Spotify", src: "/images/spotify.png" },
  { name: "Telegram", src: "/images/telegram.png" },
  { name: "TikTok", src: "/images/tiktok.png" },
]

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-orange-50/40 dark:bg-[#090807]"
    >
      {/* Background globe & vertical stripe pattern */}
      <Image
        src="/images/bg.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-center opacity-25 dark:opacity-95"
      />

      {/* Soft side and bottom fades so text and edges blend smoothly */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/80 via-transparent to-transparent dark:from-[#090807]/85 dark:via-[#090807]/30 dark:to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent dark:from-[#090807] dark:to-transparent" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 pt-10 pb-12 sm:px-6 md:pt-14 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pt-12 lg:pb-16">
        {/* Left Column: Badge, Headline, Description, and CTA Buttons */}
        <div className="space-y-6 lg:col-span-6">
          {/* Top Pill Badge */}
          <div className="inline-flex items-center rounded-full border border-orange-500/35 bg-orange-500/10 px-3.5 py-1 text-xs font-medium text-orange-700 dark:bg-orange-950/40 dark:text-orange-200">
            World&apos;s #1 SMM PANEL
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl leading-[1.12] font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.35rem] dark:text-white">
            World&apos;s Best and
            <span className="block bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent">
              Cheapest SMM Panel
            </span>
            Services Provider
          </h1>

          {/* Supporting Copy */}
          <div className="max-w-lg space-y-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
            <p>
              4,562+ services across 12 platforms. 2.4M+ orders delivered.
              Starting at $0.01/1K. Orders begin in 1 minute.
            </p>
            <p>
              Special Offer: Deposit $100 and get a 5% Bonus instantly.
            </p>
          </div>

          {/* Action Buttons using shadcn Button */}
          <div id="signup" className="flex flex-wrap items-center gap-4 pt-2">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="#signin" />}
              className="h-11 gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-400 px-7 text-sm font-semibold text-white shadow-[0_0_24px_rgba(249,115,22,0.5)] hover:from-orange-600 hover:to-orange-500"
            >
              <Lock className="size-4" />
              <span>Sign in</span>
            </Button>

            <Button
              variant="outline"
              size="lg"
              nativeButton={false}
              render={<Link href="#register" />}
              className="h-11 rounded-lg border-orange-500/45 bg-white/80 px-6 text-sm font-medium text-zinc-900 hover:bg-orange-50 dark:border-orange-500/45 dark:bg-black/50 dark:text-white dark:hover:bg-orange-500/15"
            >
              Create An Account
            </Button>
          </div>
        </div>

        {/* Right Column: Layered Hero Artwork & Social Icons Card */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto h-[410px] w-full max-w-[540px] sm:h-[500px]">
            {/* Layer 1: Red moon behind the person */}
            <div className="pointer-events-none absolute top-[14%] left-[50%] z-0 w-[330px] -translate-x-1/2 sm:top-[11%] sm:left-[50%] sm:w-[430px]">
              <Image
                src="/images/redmoon.png"
                alt=""
                width={642}
                height={633}
                priority
                className="h-auto w-full object-contain"
              />
            </div>

            {/* Layer 2: Clipboard analytics card behind left side */}
            <div className="pointer-events-none absolute bottom-[16%] left-0 z-10 w-[195px] -rotate-12 drop-shadow-[0_16px_30px_rgba(0,0,0,0.45)] sm:bottom-[15%] sm:left-[2%] sm:w-[250px]">
              <Image
                src="/images/clipboard.png"
                alt="Analytics dashboard"
                width={4096}
                height={2431}
                className="h-auto w-full object-contain"
              />
            </div>

            {/* Layer 3: Main person image */}
            <div className="pointer-events-none absolute bottom-0 left-[52%] z-20 w-[265px] -translate-x-1/2 sm:left-[53%] sm:w-[325px]">
              <Image
                src="/images/person.png"
                alt="Smiling Inforisen representative"
                width={832}
                height={1248}
                priority
                className="h-auto w-full object-contain"
              />
            </div>

            {/* Layer 4: 3D rising orange chart & arrow on bottom-right */}
            <div className="pointer-events-none absolute right-0 bottom-[4%] z-30 w-[210px] drop-shadow-[0_12px_24px_rgba(0,0,0,0.4)] sm:right-[1%] sm:bottom-[3%] sm:w-[265px]">
              <Image
                src="/images/spike.png"
                alt="Growth bar chart"
                width={4096}
                height={4096}
                className="h-auto w-full object-contain"
              />
            </div>

            {/* Layer 5: Foreground transparent glass Inforisen tab & social platform box */}
            <div className="absolute bottom-[1%] left-1/2 z-40 flex w-[94%] max-w-[390px] -translate-x-1/2 flex-col items-center sm:left-[54%] sm:w-auto">
              {/* Top lighter glass pill */}
              <div className="relative z-10 -mb-3.5 rounded-2xl border border-white/25 bg-white/10 px-12 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_8px_20px_rgba(0,0,0,0.18)] backdrop-blur-[3px] sm:px-16">
                <span className="text-base font-bold tracking-wide text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)] sm:text-lg">
                  Inforisen
                </span>
              </div>

              {/* Bottom smoked-glass social icons box */}
              <div className="flex items-center gap-3 rounded-[24px] border border-white/10 bg-[#141313]/55 px-6 pt-6 pb-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_14px_30px_rgba(0,0,0,0.35)] backdrop-blur-[1px] sm:gap-4 sm:px-8 sm:pt-7 sm:pb-4.5">
                {socialIcons.map((icon) => (
                  <a
                    key={icon.name}

                    aria-label={icon.name}
                    className="flex size-10 items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 hover:scale-110 sm:size-12"
                  >
                    <Image
                      src={icon.src}
                      alt={icon.name}
                      width={48}
                      height={48}
                      className="size-full object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.4)]"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
