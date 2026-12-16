"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowUpRight, CalendarCheck } from "lucide-react";
import { navItems, siteConfig } from "@/content/site";

const desktopPrimaryLinks = [
  { label: "About", href: "/about-me" },
  { label: "Seeking Gamma", href: "/seeking-gamma" },
  { label: "AI Genius", href: "/ai-genius-101" },
  { label: "Blog", href: "/blog" },
];

const desktopExploreLinks = [
  { label: "Seeking Singularity", href: "/seeking-singularity", external: false },
  {
    label: "The Equanomics Manifesto",
    href: "/the-equanomics-manifesto",
    external: false,
  },
  { label: "Archimedes", href: "/archimedes", external: false },
  {
    label: "Modern Slavery: A Manifesto for Liberation",
    href: "https://crystaltaggart.com/modern-slavery-a-manifesto-for-liberation/",
    external: true,
  },
  {
    label: "▶️ | Seeking Gamma",
    href: "https://www.youtube.com/@SeekingGamma",
    external: true,
  },
  {
    label: "Quantum Creation Summit",
    href: "https://crystaltaggart.com/?page_id=932",
    external: true,
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setMoreOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-6 rounded-full border border-rose-gold/35 bg-wine-black/60 px-5 py-3 sm:px-7 backdrop-blur-xl transition-all duration-500 ${
          scrolled
            ? "shadow-[0_14px_45px_-12px_rgba(255,95,162,0.38)] bg-wine-black/78"
            : "shadow-[0_12px_38px_-14px_rgba(224,69,123,0.28)]"
        }`}
      >
        {/* Left: Compact Logo */}
        <Link
          href="/"
          aria-label="Crystal Taggart Home"
          className="relative shrink-0 flex items-center focus-visible:rounded-lg"
        >
          <Image
            src={siteConfig.images.logo}
            alt="Crystal Taggart"
            width={220}
            height={56}
            priority
            className="h-11 lg:h-14 w-auto object-contain"
          />
        </Link>

        {/* Center: Max 5 single-line links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex flex-1 items-center justify-center gap-7 xl:gap-9"
        >
          {desktopPrimaryLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`link-sweep whitespace-nowrap text-[13px] xl:text-[14px] tracking-[0.08em] uppercase transition-colors ${
                  active
                    ? "text-light-text font-medium"
                    : "text-light-text/85 hover:text-light-text"
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-hot-pink shadow-[0_0_8px_rgba(255,95,162,0.9)]"
                  />
                )}
                <span>{item.label}</span>
              </Link>
            );
          })}

          {/* 5th item: Explore dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              aria-expanded={moreOpen}
              aria-haspopup="true"
              onClick={() => setMoreOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] xl:text-[14px] tracking-[0.08em] uppercase text-light-text/85 hover:text-rose-gold transition-colors py-1"
            >
              <span>Explore</span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ${
                  moreOpen ? "rotate-180 text-hot-pink" : ""
                }`}
              />
            </button>

            {moreOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-72">
                <div className="glass-card rounded-2xl p-2 shadow-2xl">
                  {desktopExploreLinks.map((item) =>
                    item.external ? (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-[13px] tracking-wide text-light-text/85 hover:bg-white/[0.06] hover:text-hot-pink transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" />
                      </a>
                    ) : (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMoreOpen(false)}
                        className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[13px] tracking-wide text-light-text/85 hover:bg-white/[0.06] hover:text-hot-pink transition-colors"
                      >
                        <span>{item.label}</span>
                      </Link>
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right: Primary Gradient Book a Call CTA */}
        <div className="hidden lg:flex shrink-0 items-center">
          <a
            href={siteConfig.social.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-pink-primary inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2 text-[13px] font-semibold tracking-[0.08em] uppercase text-light-text shadow-[0_8px_24px_-6px_rgba(255,95,162,0.65)] hover:shadow-[0_12px_30px_-4px_rgba(255,95,162,0.8)] transition-all"
          >
            <CalendarCheck className="h-3.5 w-3.5 shrink-0" />
            <span>Book a Call</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-rose-gold/35 bg-berry/50 text-light-text hover:border-hot-pink transition-colors"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto lg:hidden mt-2 mx-auto max-w-7xl rounded-3xl border border-rose-gold/30 bg-wine-black/95 backdrop-blur-2xl px-5 py-5 max-h-[80vh] overflow-y-auto shadow-[0_20px_60px_-15px_rgba(176,32,111,0.5)]">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
            {navItems.map((item) =>
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-light-text/90 hover:bg-white/[0.05] hover:text-hot-pink"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-70" />
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                    pathname === item.href
                      ? "bg-raspberry/25 text-hot-pink font-medium"
                      : "text-light-text/90 hover:bg-white/[0.05]"
                  }`}
                >
                  {pathname === item.href && (
                    <span className="h-1.5 w-1.5 rounded-full bg-hot-pink" />
                  )}
                  <span>{item.label}</span>
                </Link>
              )
            )}
          </nav>

          <div className="mt-5 pt-4 border-t border-rose-gold/20">
            <a
              href={siteConfig.social.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-pink-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-light-text shadow-[0_10px_28px_-8px_rgba(255,95,162,0.65)]"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Book a Call</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
