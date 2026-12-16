"use client";

import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { WaveCanvas } from "@/components/WaveCanvas";
import { SplitText } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import { Reveal } from "@/components/Reveal";
import { heroContent, siteConfig } from "@/content/site";

export function HeroSection() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-wine-black pt-28 pb-20 sm:pt-32">
      {/* Large radial pink & raspberry glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 52% at 18% 22%, rgba(176, 32, 111, 0.34), transparent 70%), radial-gradient(50% 48% at 84% 72%, rgba(255, 95, 162, 0.24), transparent 70%), radial-gradient(45% 40% at 52% 10%, rgba(74, 13, 58, 0.65), transparent 75%)",
        }}
      />

      {/* Ambient drifting orbs */}
      <div
        aria-hidden="true"
        className="animate-orb-slow pointer-events-none absolute -top-20 -left-24 h-[400px] w-[400px] rounded-full bg-raspberry/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="animate-orb-reverse pointer-events-none absolute bottom-6 right-4 h-[360px] w-[360px] rounded-full bg-hot-pink/20 blur-[125px]"
      />

      {/* Interactive EEG / Gamma Wave Canvas — positioned behind & below text area */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] z-0 opacity-85">
        <WaveCanvas />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typography */}
          <div className="lg:col-span-7 space-y-7">
            <Reveal delay={0.05}>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-rose-gold/40 bg-berry/55 px-4 py-1.5 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-hot-pink" />
                <span className="text-[11px] uppercase tracking-[0.2em] text-rose-gold">
                  {heroContent.eyebrow}
                </span>
              </div>
            </Reveal>

            <SplitText
              as="h1"
              animateOnLoad
              text={heroContent.headline}
              highlightWords={["potential", "heaven"]}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.04] tracking-tight text-light-text"
              delay={0.12}
              stagger={0.06}
            />

            <Reveal delay={0.32}>
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-light-text/82">
                Technology, philosophy, and meditation to reimagine systems.
              </p>
            </Reveal>

            <Reveal delay={0.42}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton href={heroContent.primaryCta.href} variant="primary">
                  <span>{heroContent.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </MagneticButton>

                <MagneticButton
                  href={heroContent.secondaryCta.href}
                  variant="outline"
                >
                  <span>{heroContent.secondaryCta.label}</span>
                </MagneticButton>
              </div>
            </Reveal>
          </div>

          {/* Right Portrait & Pulsing Pink Aura */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <Reveal delay={0.22} variant="fade-up" className="relative pb-4">
              <div className="relative flex flex-col items-center">
                <div className="relative h-72 w-72 sm:h-96 sm:w-96 flex items-center justify-center">
                  {/* Slow pulsing radial pink halo — fades to transparent well inside bounds */}
                  <div
                    aria-hidden="true"
                    className="animate-halo-pulse pointer-events-none absolute -inset-14 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(255, 95, 162, 0.38) 0%, rgba(176, 32, 111, 0.2) 42%, transparent 70%)",
                    }}
                  />

                  {/* Outer rose-gold hairline ring */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-2 rounded-full border border-rose-gold/35"
                  />

                  {/* Gradient ring border */}
                  <div className="bg-pink-primary relative h-60 w-60 sm:h-80 sm:w-80 rounded-full p-[3px] shadow-[0_28px_80px_-16px_rgba(255,95,162,0.55)]">
                    <div className="relative h-full w-full overflow-hidden rounded-full bg-wine-black">
                      <Image
                        src={siteConfig.images.portrait}
                        alt="Dr. Crystal Taggart"
                        fill
                        priority
                        sizes="(max-width: 640px) 240px, 320px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Pill cleanly positioned below the ring with zero clipping */}
                <div className="glass-card relative z-10 mt-3 whitespace-nowrap rounded-full px-5 py-2 text-xs tracking-[0.16em] uppercase text-light-text">
                  <span className="text-hot-pink mr-2">●</span>
                  Dr. Crystal Taggart
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
