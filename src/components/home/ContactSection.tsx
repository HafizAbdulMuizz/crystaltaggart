"use client";

import { CalendarCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SplitText } from "@/components/SplitText";
import { MagneticButton } from "@/components/MagneticButton";
import { contactContent } from "@/content/site";

export function ContactSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-wine-black via-berry/80 to-wine-black py-24 sm:py-32 text-light-text">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 55% at 50% 50%, rgba(255, 95, 162, 0.16), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-rose-gold">
            {contactContent.eyebrow}
          </p>
        </Reveal>

        <SplitText
          as="h2"
          text={contactContent.title}
          highlightWords={["Touch"]}
          className="mt-3 font-serif text-5xl sm:text-6xl lg:text-7xl text-light-text"
        />

        <Reveal delay={0.14}>
          <p className="mt-4 text-sm uppercase tracking-[0.18em] text-hot-pink">
            {contactContent.subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.22}>
          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-light-text/80">
            {contactContent.description}
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-9 flex justify-center">
            <MagneticButton
              href={contactContent.ctaHref}
              external
              variant="primary"
              className="px-9 py-4 text-base"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>{contactContent.ctaLabel}</span>
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
