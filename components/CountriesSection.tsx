import { SectionPill, SparkleOrnaments } from "@/components/SectionShared"

const countries = [
  {
    title: "Best SMM Panel in the USA",
    side: "left" as const,
    description:
      "YouTube dominates social media growth in the US market, viewing subscribers, watch time, views, and real engagement reaching American viewers and creators to grow and monetize faster.",
  },
  {
    title: "Best SMM Panel in India",
    side: "right" as const,
    description:
      "Indian users can deposit instantly using Visa, Mastercard, and popular international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube tailored for India's fast-growing creator and business market.",
  },
  {
    title: "Best SMM Panel in Bangladesh",
    side: "left" as const,
    description:
      "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
  },
  {
    title: "Best SMM Panel in the UK",
    side: "right" as const,
    description:
      "Facebook remains the dominant platform for UK businesses and brands. Inforisen provides followers, post reactions, live stream views, and real engagement tools for UK-based creators and marketers running active Facebook campaigns.",
  },
]

function UsaFlag() {
  return (
    <svg viewBox="0 0 60 36" className="h-9 w-14 rounded-sm shadow-sm">
      <rect width="60" height="36" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect
          key={i}
          y={i * (36 / 13)}
          width="60"
          height={36 / 13}
          fill="#b22234"
        />
      ))}
      <rect width="26" height={(36 / 13) * 7} fill="#3c3b6e" />
    </svg>
  )
}

function IndiaFlag() {
  return (
    <svg viewBox="0 0 60 36" className="h-9 w-14 rounded-sm shadow-sm">
      <rect width="60" height="12" fill="#FF9933" />
      <rect y="12" width="60" height="12" fill="#FFFFFF" />
      <rect y="24" width="60" height="12" fill="#138808" />
      <circle
        cx="30"
        cy="18"
        r="4.5"
        fill="none"
        stroke="#000080"
        strokeWidth="1.2"
      />
    </svg>
  )
}

function BangladeshFlag() {
  return (
    <svg viewBox="0 0 60 36" className="h-9 w-14 rounded-sm shadow-sm">
      <rect width="60" height="36" fill="#006a4e" />
      <circle cx="27" cy="18" r="9.5" fill="#f42a41" />
    </svg>
  )
}

function EnglandFlag() {
  return (
    <svg viewBox="0 0 60 36" className="h-9 w-14 rounded-sm shadow-sm">
      <rect width="60" height="36" fill="#FFFFFF" />
      <rect x="26" width="8" height="36" fill="#CE1124" />
      <rect y="14" width="60" height="8" fill="#CE1124" />
    </svg>
  )
}

export function CountriesSection() {
  return (
    <section
      id="countries"
      className="relative overflow-hidden bg-white py-16 sm:py-24 dark:bg-[#070504]"
    >
      {/* Left & right soft warm radial glows */}
      <div className="pointer-events-none absolute top-1/2 -left-32 size-[360px] -translate-y-1/2 rounded-full bg-orange-500/15 blur-[110px] dark:bg-[#8c4317]/30" />
      <div className="pointer-events-none absolute bottom-10 -right-32 size-[360px] rounded-full bg-orange-500/15 blur-[110px] dark:bg-[#8c4317]/30" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <SparkleOrnaments />
          <SectionPill>SMM Panel Provider</SectionPill>

          <h2 className="mt-4 font-mono text-2xl font-medium tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            Best SMM Panel Provider{" "}
            <span className="text-[#e87938]">By Countries</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-zinc-600 sm:text-[13px] dark:text-zinc-400">
            The best SMM panel provider by country varies based on specific needs
            and preferences; this serves as a localized or key regions.
          </p>
        </div>

        {/* Staggered Vertical Timeline */}
        <div className="relative mt-14">
          {/* Center vertical timeline spine (visible md+) */}
          <div className="pointer-events-none absolute top-10 bottom-10 left-1/2 hidden w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#e87938] via-emerald-400/70 to-[#e87938] md:block" />

          <div className="space-y-8 md:space-y-6">
            {countries.map((country) => {
              const isLeft = country.side === "left"
              return (
                <div
                  key={country.title}
                  className="relative grid items-center gap-6 md:grid-cols-2"
                >
                  {/* Milestone dot on the center spine */}
                  <div className="pointer-events-none absolute top-1/2 left-1/2 z-10 hidden size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff7828] shadow-[0_0_14px_rgba(249,115,22,0.8)] md:block" />

                  {/* Card wrapper placed on left or right column */}
                  <div
                    className={
                      isLeft
                        ? "md:col-start-1 md:pr-10"
                        : "md:col-start-2 md:pl-10"
                    }
                  >
                    <div className="relative">
                      {/* Thin horizontal connector line to center dot */}
                      <span
                        className={`pointer-events-none absolute top-1/2 hidden h-[1px] w-10 border-t border-dashed border-zinc-400 md:block dark:border-white/25 ${
                          isLeft ? "-right-10" : "-left-10"
                        }`}
                      />

                      {/* Sleek open-C glowing bracket around the inner side */}
                      <div
                        className={`rounded-xl border border-zinc-200 bg-zinc-50 p-5 shadow-sm dark:border-[#8c4b27]/50 dark:bg-[#12100f] ${
                          isLeft
                            ? "md:border-r-2 md:border-r-[#e87938]/70"
                            : "md:border-l-2 md:border-l-[#e87938]/70"
                        }`}
                      >
                        <h3 className="text-sm font-semibold text-[#e87938] sm:text-base">
                          {country.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {country.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom Flag Summary Card */}
        <div className="mx-auto mt-14 max-w-2xl rounded-xl border border-zinc-200 bg-zinc-50 px-6 py-5 text-center shadow-sm dark:border-white/10 dark:bg-[#141210]/90">
          <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300">
            These providers excel in their respective countries by offering
            tailored solutions, understanding local dynamics, and delivering
            results that meet the unique needs of businesses and individuals in
            the{" "}
            <span className="font-medium text-[#e87938]">
              US, UK, India, and Bangladesh.
            </span>
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <UsaFlag />
            <IndiaFlag />
            <BangladeshFlag />
            <EnglandFlag />
          </div>
        </div>
      </div>
    </section>
  )
}
