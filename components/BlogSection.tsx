import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import {
  orangeCtaClasses,
  SectionPill,
  SparkleOrnaments,
} from "@/components/SectionShared"
import { Button } from "@/components/ui/button"

const blogPosts = [
  {
    tag: "SMM Panel",
    date: "Sunday, 08 Mar 2025",
    title: "What Is SMM Panel? Why SMM Panels are Important in 2024?",
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
    artworkGradient: "from-sky-400 via-indigo-400 to-purple-500",
    motif: "brain",
  },
  {
    tag: "Marketing",
    date: "Sunday, 08 Mar 2025",
    title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
    excerpt:
      "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and...",
    artworkGradient: "from-violet-300 via-pink-200 to-purple-400",
    motif: "cubes",
  },
  {
    tag: "SMM Panel",
    date: "Sunday, 08 Mar 2025",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    excerpt:
      "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the f...",
    artworkGradient: "from-indigo-600 via-purple-500 to-cyan-400",
    motif: "prism",
  },
]

function BlogArtwork({
  gradient,
  motif,
}: {
  gradient: string
  motif: string
}) {
  return (
    <div
      className={`relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br ${gradient}`}
    >
      {motif === "brain" && (
        <div className="size-16 rounded-full bg-white/30 shadow-[0_0_40px_rgba(255,255,255,0.6)] backdrop-blur-sm" />
      )}
      {motif === "cubes" && (
        <div className="flex items-center gap-3">
          <div className="size-11 rotate-12 rounded-lg bg-white/75 shadow-lg" />
          <div className="size-12 -rotate-6 rounded-lg bg-white/85 shadow-lg" />
          <div className="size-11 rotate-12 rounded-lg bg-white/75 shadow-lg" />
        </div>
      )}
      {motif === "prism" && (
        <div className="size-14 rotate-45 rounded-lg bg-gradient-to-tr from-cyan-300 via-fuchsia-400 to-white/90 shadow-2xl" />
      )}
    </div>
  )
}

export function BlogSection() {
  return (
    <section
      id="blog"
      className="relative overflow-hidden bg-white py-16 sm:py-24 dark:bg-[#040404]"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <SparkleOrnaments />
          <SectionPill>Our Blogs</SectionPill>

          <h2 className="mt-4 font-mono text-2xl font-medium tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            Recently Posted{" "}
            <span className="text-[#e87938]">Blog</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-zinc-600 sm:text-[13px] dark:text-zinc-400">
            This section addresses frequently asked questions to help you better
            understand our services, timelines, and how we deliver consistent,
            high-quality results.
          </p>
        </div>

        {/* 3 Blog Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.title} className="group flex flex-col">
              {/* Thumbnail */}
              <div className="relative">
                <BlogArtwork
                  gradient={post.artworkGradient}
                  motif={post.motif}
                />
                <span className="absolute right-3 bottom-3 rounded-full bg-white px-3 py-0.5 text-[10px] font-medium text-[#e87938] shadow">
                  {post.tag}
                </span>
              </div>

              {/* Meta & Excerpt */}
              <p className="mt-4 text-[11px] font-medium text-[#e87938]">
                {post.date}
              </p>

              <h3 className="mt-1.5 text-sm font-semibold leading-snug text-zinc-900 transition-colors group-hover:text-[#e87938] sm:text-base dark:text-white">
                {post.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {post.excerpt}
              </p>

              <Link
                href="#blog"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#e87938] hover:underline"
              >
                <span>Read More</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </article>
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-10 flex justify-center">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href="#blog" />}
            className={`h-10 px-6 text-xs ${orangeCtaClasses}`}
          >
            <span>View Our All Blog Post</span>
            <ArrowUpRight className="size-3.5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
