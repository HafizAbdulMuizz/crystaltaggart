"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { SplitText } from "@/components/SplitText";
import { Reveal } from "@/components/Reveal";
import { journeyContent } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const total = journeyContent.stages.length;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=260%",
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(
            total - 1,
            Math.floor(self.progress * total * 0.999)
          );
          setActiveIndex(idx);
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${Math.max(
              0.08,
              self.progress
            )})`;
          }
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-wine-black py-24 sm:py-28 lg:min-h-screen lg:flex lg:items-center text-light-text"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[480px] w-[480px] rounded-full bg-raspberry/18 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8">
        <div className="mb-10 lg:mb-14">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.24em] text-rose-gold">
              {journeyContent.eyebrow}
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text={journeyContent.title}
            highlightWords={["Journey"]}
            className="mt-2 font-serif text-4xl sm:text-5xl lg:text-6xl text-light-text"
          />
        </div>

        {/* Desktop Pinned Cross-Fading Timeline */}
        <div className="hidden lg:block">
          {/* Progress Line + Step Tabs */}
          <div className="relative mb-10">
            <div className="h-[1px] w-full bg-rose-gold/20" />
            <div
              ref={progressRef}
              className="bg-pink-primary absolute top-0 left-0 h-[2px] w-full origin-left transition-transform duration-150"
              style={{ transform: `scaleX(${(activeIndex + 1) / 4})` }}
            />
            <div className="mt-5 grid grid-cols-4 gap-4">
              {journeyContent.stages.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`text-left transition-all duration-300 ${
                      isActive ? "opacity-100" : "opacity-50 hover:opacity-80"
                    }`}
                  >
                    <span className="block text-xs tracking-[0.2em] text-hot-pink">
                      {stage.step}
                    </span>
                    <span className="mt-1 block font-serif text-2xl tracking-wide text-light-text">
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cross-fading Stage Panel */}
          <div className="relative min-h-[240px]">
            {journeyContent.stages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={stage.id}
                  aria-hidden={!isActive}
                  className={`glass-card rounded-3xl p-10 transition-all duration-500 ${
                    isActive
                      ? "relative opacity-100 translate-y-0"
                      : "pointer-events-none absolute inset-0 opacity-0 translate-y-4"
                  }`}
                >
                  <div className="grid items-center gap-8 grid-cols-12">
                    <div className="col-span-3">
                      <span className="outline-rose-gold font-serif text-7xl">
                        {stage.step}
                      </span>
                      <h3 className="mt-2 font-serif text-3xl tracking-wide text-light-text">
                        {stage.title}
                      </h3>
                    </div>
                    <div className="col-span-9 space-y-6">
                      <p className="font-serif text-2xl leading-relaxed text-light-text/90">
                        {stage.description}
                      </p>
                      <Link
                        href={stage.href}
                        className="link-sweep text-xs uppercase tracking-[0.2em] text-hot-pink"
                      >
                        <span>{stage.ctaLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Stacked Timeline */}
        <div className="grid gap-5 lg:hidden">
          {journeyContent.stages.map((stage, idx) => (
            <Reveal key={stage.id} delay={idx * 0.06}>
              <div className="glass-card rounded-3xl p-6 sm:p-7 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-hot-pink">
                    {stage.step} · {stage.title}
                  </span>
                </div>
                <p className="text-base leading-relaxed text-light-text/84">
                  {stage.description}
                </p>
                <div className="pt-1">
                  <Link
                    href={stage.href}
                    className="link-sweep text-xs uppercase tracking-[0.18em] text-rose-gold"
                  >
                    <span>{stage.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
