import Image from "next/image"
import Link from "next/link"

const footerColumns = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "#home" },
      { label: "Services", href: "#service" },
      { label: "Sign Up", href: "#signup" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "API", href: "#features" },
      { label: "Payment Method", href: "#payment-methods" },
      { label: "Blog", href: "#blog" },
      { label: "Tutorial Video", href: "#how-it-works" },
    ],
  },
  {
    title: "Our Services",
    links: [
      { label: "Facebook SMM Panel", href: "#service" },
      { label: "Youtube SMM Channel", href: "#service" },
      { label: "TikTok SMM Channel", href: "#service" },
      { label: "X (Twitter) SMM Channel", href: "#service" },
      { label: "Telegram SMM Channel", href: "#service" },
      { label: "Spotify SMM Channel", href: "#service" },
    ],
  },
  {
    title: "Service Area",
    links: [
      { label: "SMM Panel BD", href: "#countries" },
      { label: "SMM Panel UK", href: "#countries" },
      { label: "SMM Panel India", href: "#countries" },
      { label: "SMM Panel Indonesia", href: "#countries" },
      { label: "SMM Panel Thailand", href: "#countries" },
      { label: "SMM Panel Pakistan", href: "#countries" },
    ],
  },
]

const socialLinks = [
  { name: "Facebook", src: "/images/fb.png", href: "#home" },
  { name: "Instagram", src: "/images/insta.png", href: "#home" },
  { name: "LinkedIn", src: "/images/linkedin.png", href: "#home" },
  { name: "Spotify", src: "/images/spotify.png", href: "#home" },
  { name: "Telegram", src: "/images/telegram.png", href: "#home" },
  { name: "TikTok", src: "/images/tiktok.png", href: "#home" },
]

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-zinc-200 bg-white pt-14 dark:border-white/10 dark:bg-[#050404]"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Brand Outline + Social Media Icons */}
        <div className="flex flex-col justify-between gap-6 pb-8 sm:flex-row sm:items-end">
          <div className="max-w-sm">
            <span
              className="text-3xl font-bold tracking-tight text-transparent select-none"
              style={{
                WebkitTextStroke: "1px rgba(232,121,56,0.55)",
              }}
            >
              Inforisen
            </span>
            <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              We are the World&apos;s best and cheapest wholesale SMM Panel
              services provider. All of our service are cost-effective and
              genuine, with no bots or fake content.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#e87938]">
              Follow Us On Social Media
            </p>
            <div className="mt-2.5 flex items-center gap-2">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="flex size-8 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 p-1.5 transition-colors hover:border-[#e87938] dark:border-[#7c4322]/60 dark:bg-[#120e0b]"
                >
                  <Image
                    src={social.src}
                    alt={social.name}
                    width={20}
                    height={20}
                    className="size-full object-contain"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Orange Divider */}
        <div className="h-[1px] w-full bg-gradient-to-r from-[#8c4b27]/70 via-[#e87938]/50 to-[#8c4b27]/70" />

        {/* 5-Column Links & Contact Grid */}
        <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-3 lg:grid-cols-5">
          {/* Address & Email Column */}
          <div className="col-span-2 space-y-5 sm:col-span-1">
            <div>
              <h3 className="text-xs font-semibold text-[#e87938]">Address</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                Daffodil Smart City, Birulia, Savar,
                <br />
                Dhaka- 1216, Bangladesh
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-[#e87938]">Email</h3>
              <Link
                href="mailto:info@inforisen.com"
                className="mt-1.5 inline-block text-xs text-zinc-600 hover:text-[#e87938] dark:text-zinc-400"
              >
                info@inforisen.com
              </Link>
            </div>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold text-[#e87938]">
                {col.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-zinc-600 transition-colors hover:text-[#e87938] dark:text-zinc-400 dark:hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-zinc-200 py-5 text-[11px] text-zinc-500 sm:flex-row dark:border-white/10 dark:text-zinc-400">
          <p>
            © Copyright 2025 Inforisen | Owned and Operated by IT OPW | Trade
            License: TRAD/DHAKA/012345/2025
          </p>
          <div className="flex items-center gap-5">
            <Link href="#privacy" className="hover:text-[#e87938]">
              Privacy Policy
            </Link>
            <Link href="#terms" className="hover:text-[#e87938]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>

      {/* Giant Outlined Brand Watermark + Bottom Sunrise Horizon Glow */}
      <div className="relative mt-6 flex h-32 items-end justify-center overflow-hidden sm:h-44">
        <div className="pointer-events-none absolute -bottom-16 left-1/2 h-44 w-[520px] -translate-x-1/2 rounded-full bg-orange-400/25 blur-[60px] dark:bg-gradient-to-t dark:from-white/50 dark:via-[#e87938]/40 dark:to-transparent" />
        <span
          aria-hidden="true"
          className="relative z-10 translate-y-3 text-6xl font-bold tracking-tight text-transparent select-none sm:text-8xl md:text-[9rem]"
          style={{
            WebkitTextStroke: "1.5px rgba(232,121,56,0.4)",
          }}
        >
          Inforisen
        </span>
        {/* Subtle horizontal horizon stripes across bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent 0px, transparent 10px, rgba(255,255,255,0.08) 11px)",
          }}
        />
      </div>
    </footer>
  )
}
