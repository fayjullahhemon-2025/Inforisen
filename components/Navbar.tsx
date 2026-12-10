"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Lock, Menu, Moon } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

// Navigation links shown in the center (desktop) and inside the mobile drawer
const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#service" },
  { label: "API", href: "#api" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
  { label: "Blog", href: "#blog" },
]

export function Navbar() {
  // Tracks whether the site is in dark mode (starts in dark mode to match the design)
  const [isDark, setIsDark] = useState(true)

  // Toggles the "dark" class on <html> so Tailwind dark mode updates everywhere
  function handleToggleTheme() {
    const nextIsDark = !isDark
    setIsDark(nextIsDark)
    document.documentElement.classList.toggle("dark", nextIsDark)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-[#09090b]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white"
        >
          Inforisen
        </Link>

        {/* Center: Desktop Navigation Links (hidden on small screens) */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: Sign Up, Theme Toggle, and Mobile Menu Button */}
        <div className="flex items-center gap-3">
          {/* Desktop Sign Up Button */}
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href="#signup" />}
            className="hidden gap-2 text-zinc-700 hover:text-zinc-950 md:inline-flex dark:text-zinc-200 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <Lock className="size-4" />
            <span>Sign Up</span>
          </Button>

          {/* Custom Image Theme Toggle */}
          <button
            type="button"
            role="switch"
            aria-checked={!isDark}
            aria-label="Toggle light and dark theme"
            onClick={handleToggleTheme}
            className="relative flex h-8 w-[60px] cursor-pointer items-center overflow-hidden rounded-full p-0.5 ring-1 ring-amber-300/40 shadow-[0_0_10px_rgba(245,158,11,0.35)] transition-all"
          >
            {/* Desert sunrise background image from ImgBB (flipped & cropped so camel shows on the left) */}
            <Image
              src="https://i.ibb.co.com/v4JzqY5b/lightmode.jpg"
              alt=""
              fill
              sizes="60px"
              className="-scale-x-100 object-cover object-[50%_55%]"
              priority
            />

            {/* Slight dark overlay when switched away from sun state */}
            <span
              className={`absolute inset-0 transition-colors duration-300 ${
                isDark ? "bg-transparent" : "bg-slate-950/60"
              }`}
            />

            {/* Sliding white circle thumb */}
            <span
              className={`relative z-10 flex size-7 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-300 ${
                isDark ? "translate-x-7" : "translate-x-0"
              }`}
            >
              {isDark ? (
                <Image
                  src="https://i.ibb.co.com/2Y89dYrn/sun.gif"
                  alt="Sun"
                  width={22}
                  height={22}
                  unoptimized
                  className="size-5.5 object-contain"
                />
              ) : (
                <Moon className="size-4 text-slate-800" />
              )}
            </span>
          </button>

          {/* Mobile Menu Drawer (only visible below md breakpoint) */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Open menu"
                    className="text-zinc-700 dark:text-zinc-200"
                  />
                }
              >
                <Menu className="size-5" />
              </SheetTrigger>

              <SheetContent
                side="right"
                className="w-72 border-black/10 bg-white dark:border-white/10 dark:bg-[#09090b]"
              >
                <SheetHeader className="border-b border-black/10 pb-4 dark:border-white/10">
                  <SheetTitle className="text-left text-xl font-bold text-zinc-900 dark:text-white">
                    Inforisen
                  </SheetTitle>
                </SheetHeader>

                <div className="flex flex-col gap-2 px-4 py-4">
                  {navLinks.map((link) => (
                    <SheetClose
                      key={link.label}
                      render={
                        <Link
                          href={link.href}
                          className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white"
                        />
                      }
                    >
                      {link.label}
                    </SheetClose>
                  ))}

                  <div className="mt-4 border-t border-black/10 pt-4 dark:border-white/10">
                    <SheetClose
                      render={
                        <Link
                          href="#signup"
                          className={buttonVariants({
                            className:
                              "w-full gap-2 bg-orange-500 text-white hover:bg-orange-600",
                          })}
                        />
                      }
                    >
                      <Lock className="size-4" />
                      <span>Sign Up</span>
                    </SheetClose>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
