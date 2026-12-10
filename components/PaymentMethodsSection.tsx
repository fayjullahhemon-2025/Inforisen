import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import {
  orangeCtaClasses,
  SectionPill,
  SparkleOrnaments,
} from "@/components/SectionShared"
import { Button } from "@/components/ui/button"

const orbitLogos = [
  {
    name: "American Express",
    src: "/images/american-express-1 1.png",
    position: "top-[16%] left-[21%] sm:left-[23%]",
  },
  {
    name: "Mastercard",
    src: "/images/mastercard-modern-design- 1.png",
    position: "top-[16%] right-[21%] sm:right-[23%]",
  },
  {
    name: "DBL Nexus",
    src: "/images/nexus.png",
    position: "top-[32%] left-1/2 -translate-x-1/2",
  },
  {
    name: "bKash",
    src: "/images/bkash 1.png",
    position: "top-[51%] left-[31%] sm:left-[33%]",
  },
  {
    name: "Nagad",
    src: "/images/nagad-1 1.png",
    position: "top-[51%] right-[31%] sm:right-[33%]",
  },
  {
    name: "Visa",
    src: "/images/visa.png",
    position: "bottom-[16%] left-[10%] sm:left-[12%]",
  },
  {
    name: "UnionPay",
    src: "/images/unionpay 1.png",
    position: "bottom-[3%] left-1/2 -translate-x-1/2",
  },
  {
    name: "Upay",
    src: "/images/upay.png",
    position: "bottom-[16%] right-[10%] sm:right-[12%]",
  },
]

const orbitDots = [
  "top-[28%] left-[27%]",
  "top-[36%] left-[54%]",
  "top-[42%] left-[15%]",
  "top-[56%] left-[48%]",
  "top-[50%] right-[24%]",
  "bottom-[12%] left-[26%]",
  "bottom-[10%] right-[38%]",
]

export function PaymentMethodsSection() {
  return (
    <section
      id="payment-methods"
      className="relative overflow-hidden bg-white py-16 sm:py-24 dark:bg-[#040404]"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <SparkleOrnaments />
          <SectionPill>Payment Methods</SectionPill>

          <h2 className="mt-4 font-mono text-2xl leading-[1.35] font-medium tracking-tight text-zinc-900 sm:text-[1.75rem] dark:text-white">
            <span className="block text-[#e87938]">
              10+ Payment Methods Available
            </span>
            For International User and Local Users
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-zinc-600 sm:text-[13px] dark:text-zinc-400">
            Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket,
            Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch,
            Dmoney, MCash, DBL Nexus, and MeghnaPay — all accepted. Every
            transaction is verified through Pay Station and EPS gateways.
          </p>

          <div className="mt-6 flex justify-center">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="#signup" />}
              className={`h-10 px-6 text-xs ${orangeCtaClasses}`}
            >
              <span>Create An Account</span>
              <ArrowUpRight className="size-3.5" />
            </Button>
          </div>
        </div>

        {/* Concentric 3D Elliptical Orbits & Floating Payment Badges */}
        <div className="relative mx-auto mt-10 h-[270px] w-full max-w-4xl sm:h-[340px]">
          {/* Outer orbit ring */}
          <div className="pointer-events-none absolute inset-x-0 bottom-4 mx-auto h-[200px] w-[96%] rounded-[100%] border border-orange-500/20 bg-gradient-to-t from-orange-500/10 via-transparent to-transparent sm:h-[250px] dark:border-[#7c4322]/40 dark:from-[#261810]/70" />
          {/* Middle orbit ring */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[26%] mx-auto h-[155px] w-[72%] rounded-[100%] border border-orange-500/20 bg-gradient-to-t from-orange-500/10 via-transparent to-transparent sm:h-[190px] dark:border-[#7c4322]/45 dark:from-[#2c1c12]/75" />
          {/* Inner orbit ring */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[46%] mx-auto h-[110px] w-[46%] rounded-[100%] border border-orange-500/25 bg-gradient-to-t from-orange-500/15 via-transparent to-transparent sm:h-[130px] dark:border-[#8c4b27]/50 dark:from-[#362114]/80" />

          {/* Small glowing orbital indicator dots */}
          {orbitDots.map((dotPos, index) => (
            <span
              key={index}
              className={`pointer-events-none absolute hidden size-2 rounded-full bg-orange-400 shadow-[0_0_8px_rgba(255,255,255,0.8)] sm:block dark:bg-white ${dotPos}`}
            />
          ))}

          {/* White circular glowing logo badges */}
          {orbitLogos.map((logo) => (
            <div
              key={logo.name}
              className={`absolute z-10 flex size-11 items-center justify-center rounded-full bg-white p-2 shadow-[0_0_24px_rgba(255,255,255,0.45)] ring-1 ring-black/5 transition-transform hover:scale-110 sm:size-14 sm:p-2.5 ${logo.position}`}
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={56}
                height={56}
                className="size-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
