"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SplitText } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import { heroContent, siteConfig } from "@/content/site";

export function MissionSection() {
  return (
    <section className="bg-blush-gradient relative overflow-hidden text-wine-black py-24 sm:py-32">
      {/* Faint pink & soft lavender-blush ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[380px] w-[380px] rounded-full bg-hot-pink/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[360px] w-[360px] rounded-full bg-[#E9D5FF]/60 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.24em] text-raspberry font-semibold">
                {heroContent.missionLabel}
              </p>
            </Reveal>

            <SplitText
              as="h2"
              text="Bridging ancient wisdom, measurable meditation, and ethical AI."
              className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-wine-black"
              stagger={0.05}
            />

            <Reveal delay={0.18}>
              <p className="text-lg leading-relaxed text-wine-black/82">
                {heroContent.missionCopy}
              </p>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="pt-2">
                <MagneticButton href="/about-me" variant="wine">
                  <span>Explore Crystal’s Story</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </MagneticButton>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal variant="clip-up" delay={0.15}>
              <div className="relative overflow-hidden rounded-3xl border border-raspberry/25 shadow-[0_30px_70px_-24px_rgba(176,32,111,0.32)] aspect-[16/10]">
                <Image
                  src={siteConfig.images.heroBg}
                  alt="Crystal Taggart vision of spiritual technology"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wine-black/45 via-transparent to-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
