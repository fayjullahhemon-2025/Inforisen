// Shared UI primitives used across landing page sections

export const orangeCtaClasses =
  "gap-2 rounded-[10px] border-[1.5px] border-[#ffd6bc]/90 bg-gradient-to-b from-[#ff9b57] via-[#fb782c] to-[#ec5818] font-medium text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.65),0_0_22px_rgba(249,115,22,0.55)] hover:from-[#ffa76b] hover:via-[#fc853d] hover:to-[#f06526]"

export function SparkleStar({ className }: { className?: string }) {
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

export function SparkleOrnaments({
  align = "center",
}: {
  align?: "center" | "left"
}) {
  return (
    <div
      className={`mb-2 flex items-center gap-2 text-zinc-700 dark:text-white/90 ${
        align === "center" ? "justify-center" : "justify-start"
      }`}
    >
      <SparkleStar className="size-2 opacity-60" />
      <SparkleStar className="size-4" />
      <SparkleStar className="size-2 opacity-60" />
    </div>
  )
}

export function SectionPill({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center rounded-full border border-orange-500/35 bg-orange-500/10 px-4 py-1 text-[11px] font-medium text-orange-700 dark:border-[#7c4322]/70 dark:bg-[#1a110b] dark:text-[#e5894f]">
      {children}
    </div>
  )
}
