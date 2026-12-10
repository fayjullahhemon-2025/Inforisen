import Image from "next/image"
import Link from "next/link"
import { Lock } from "lucide-react"

import {
  orangeCtaClasses,
  SectionPill,
  SparkleOrnaments,
  SparkleStar,
} from "@/components/SectionShared"
import { Button } from "@/components/ui/button"

export function AffiliateSection() {
  return (
    <section
      id="affiliate"
      className="relative overflow-hidden bg-zinc-50 py-16 sm:py-24 dark:bg-[#050404]"
    >
      {/* Subtle diagonal top-right glow */}
      <div className="pointer-events-none absolute -top-24 right-0 h-[380px] w-[480px] bg-[radial-gradient(ellipse_at_top_right,rgba(234,88,12,0.16),transparent_65%)]" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <div className="lg:col-span-6">
          <SparkleOrnaments align="left" />
          <SectionPill>Affiliate &amp; Child Panel</SectionPill>

          <h2 className="mt-4 font-mono text-2xl leading-[1.35] font-medium tracking-tight text-zinc-900 sm:text-[1.75rem] dark:text-white">
            Want To Earn Money With{" "}
            <span className="text-[#e87938]">
              Affiliate
              <br className="hidden sm:inline" /> &amp; Child Panel In
              Bangladesh?
            </span>
          </h2>

          <div className="mt-4 space-y-3 text-xs leading-relaxed text-zinc-600 sm:text-[13px] dark:text-zinc-300">
            <p>
              If you&apos;re interested in partnering with us and starting to
              earn through our Affiliate or Child Panel program, this is the
              perfect opportunity for you. We provide high profit margins, a
              private child panel setup, and a super easy earning system — even
              if you have no technical skills.
            </p>
            <p>Contact Us Now &amp; Start Earning Instantly (Limited Offer).</p>
          </div>

          <div className="mt-6">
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

        {/* Right Column: Orange Card + Person + Network Triangle & Control Pad */}
        <div className="relative mx-auto flex h-[340px] w-full max-w-[460px] items-end justify-center sm:h-[380px] lg:col-span-6">
          {/* Faint grid background */}
          <div
            className="pointer-events-none absolute inset-4 opacity-25 dark:opacity-45"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "34px 34px",
              maskImage:
                "radial-gradient(circle at center, black 35%, transparent 75%)",
            }}
          />

          {/* Orange Rounded Square Backdrop */}
          <div className="relative z-10 flex h-[285px] w-[275px] items-end justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#ff832b] via-[#ef5b14] to-[#a8380b] shadow-[0_0_55px_rgba(249,115,22,0.3)] sm:h-[315px] sm:w-[305px]">
            <Image
              src="/images/person.png"
              alt="Inforisen affiliate partner"
              width={832}
              height={1248}
              className="h-[295px] w-auto object-contain sm:h-[325px]"
            />
          </div>

          {/* Bottom-left floating 3D Control Board badge */}
          <div className="pointer-events-none absolute bottom-1 left-4 z-20 flex size-24 flex-col justify-between rounded-2xl border border-white/15 bg-gradient-to-br from-zinc-700 via-zinc-800 to-zinc-950 p-3 shadow-2xl sm:left-8 sm:size-28">
            <div className="flex items-center justify-between gap-2">
              <span className="h-2 w-9 rounded-full bg-amber-400" />
              <span className="size-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="size-2 rounded-full bg-zinc-400" />
              <span className="size-7 rounded-full border-2 border-orange-300/60 bg-gradient-to-b from-orange-400 to-orange-600 shadow-lg" />
              <span className="size-2 rounded-full bg-emerald-400" />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="h-2 w-7 rounded-full bg-orange-500" />
              <span className="size-2.5 rounded-full bg-amber-300" />
            </div>
          </div>

          {/* Top-right floating 3-user Affiliate Network Triangle */}
          <div className="pointer-events-none absolute top-4 right-2 z-20 sm:right-6">
            <SparkleStar className="absolute -top-2 left-2 size-3.5 text-amber-300" />
            <SparkleStar className="absolute right-0 -bottom-1 size-3 text-amber-300" />
            <svg
              viewBox="0 0 110 100"
              fill="none"
              aria-hidden="true"
              className="size-24 drop-shadow-xl sm:size-28"
            >
              <path
                d="M55 24L24 76H86L55 24Z"
                stroke="#fde68a"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {[
                { cx: 55, cy: 24 },
                { cx: 24, cy: 76 },
                { cx: 86, cy: 76 },
              ].map((node, i) => (
                <g key={i}>
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r="16"
                    fill="#fbbf24"
                    stroke="#fef3c7"
                    strokeWidth="2.5"
                  />
                  <circle cx={node.cx} cy={node.cy - 3} r="4.5" fill="#fff" />
                  <path
                    d={`M${node.cx - 7} ${node.cy + 9}c1.5-3.5 12.5-3.5 14 0`}
                    stroke="#fff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
