"use client";

import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SplitText } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import { aiGeniusContent, siteConfig } from "@/content/site";

export function AiGeniusSection() {
  return (
    <section className="relative overflow-hidden bg-wine-black py-24 sm:py-32 text-light-text">
      {/* Soft ambient raspberry & hot-pink glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/4 h-[420px] w-[420px] rounded-full bg-raspberry/22 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[340px] w-[340px] rounded-full bg-hot-pink/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Spotlight Visual */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <Reveal variant="clip-up">
              <div className="glass-card rounded-3xl p-4 sm:p-5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-rose-gold/25">
                  <Image
                    src={siteConfig.images.aiGenius}
                    alt="AI Genius 101 & 102 with Dr. Crystal Taggart"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-5 space-y-3 px-1">
                  {aiGeniusContent.pricingTiers.map((tier) => (
                    <div
                      key={tier.price}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-rose-gold/25 bg-berry/35 px-4 py-3 transition-colors hover:border-hot-pink/55"
                    >
                      <span className="text-xs sm:text-sm text-light-text/88">
                        {tier.label}
                      </span>
                      <span className="font-serif text-xl font-semibold text-champagne shrink-0">
                        {tier.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Copy & CTAs */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-rose-gold">
                <Sparkles className="h-3.5 w-3.5 text-hot-pink" />
                <span>{aiGeniusContent.eyebrow}</span>
              </div>
            </Reveal>

            <SplitText
              as="h2"
              text={aiGeniusContent.title}
              highlightWords={["Genius"]}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-light-text"
            />

            <Reveal delay={0.1}>
              <div className="grid gap-4 sm:grid-cols-2">
                {aiGeniusContent.tracks.map((track) => (
                  <div
                    key={track.code}
                    className="rounded-2xl border border-rose-gold/30 bg-berry/40 p-5 transition-colors hover:border-hot-pink/60 hover:shadow-[0_14px_40px_-14px_rgba(255,95,162,0.3)]"
                  >
                    <span className="text-xs uppercase tracking-[0.2em] text-hot-pink">
                      Track {track.code}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl text-light-text">
                      {track.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-light-text/78">
                      {track.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="space-y-3">
                <p className="text-sm italic text-rose-gold">
                  {aiGeniusContent.collaborators}
                </p>
                <p className="font-serif text-2xl sm:text-3xl text-light-text">
                  {aiGeniusContent.headline}
                </p>
                <p className="text-base leading-relaxed text-light-text/80">
                  {aiGeniusContent.body}
                </p>
                <p className="text-sm font-medium text-hot-pink">
                  {aiGeniusContent.subBody}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <MagneticButton href={aiGeniusContent.href} variant="primary">
                  <span>{aiGeniusContent.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </MagneticButton>
                <a
                  href={aiGeniusContent.href}
                  className="link-sweep text-sm text-light-text/85 hover:text-hot-pink"
                >
                  {aiGeniusContent.secondaryLabel}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
