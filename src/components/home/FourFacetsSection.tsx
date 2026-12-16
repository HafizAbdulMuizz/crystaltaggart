"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TiltCard } from "@/components/TiltCard";
import { SplitText } from "@/components/SplitText";
import { Reveal } from "@/components/Reveal";
import { fourFacetsContent } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

const glowMap = {
  violet: "rgba(255, 95, 162, 0.28)",
  gold: "rgba(242, 206, 142, 0.25)",
  rose: "rgba(224, 69, 123, 0.28)",
  ivory: "rgba(232, 180, 160, 0.25)",
};

export function FourFacetsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const cards = cardsRef.current.filter(Boolean);
      if (cards.length < 2) return;

      gsap.set(cards.slice(1), { yPercent: 18, opacity: 0.18, scale: 0.96 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=220%",
          pin: true,
          scrub: 0.9,
          anticipatePin: 1,
        },
      });

      cards.slice(1).forEach((card, i) => {
        tl.to(
          card,
          {
            yPercent: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "power2.out",
          },
          i * 0.85
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-wine-black via-berry/75 to-berry py-20 sm:py-24 lg:min-h-screen lg:flex lg:items-center text-light-text"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[1px] w-full pink-divider opacity-65"
      />

      <div className="mx-auto max-w-7xl w-full px-5 sm:px-8">
        <div className="mb-10 lg:mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Reveal>
              <p className="text-xs uppercase tracking-[0.24em] text-rose-gold">
                {fourFacetsContent.eyebrow}
              </p>
            </Reveal>
            <SplitText
              as="h2"
              text={fourFacetsContent.title}
              highlightWords={["Crystal"]}
              className="mt-2 font-serif text-4xl sm:text-5xl lg:text-6xl text-light-text"
            />
          </div>
          <p className="text-xs uppercase tracking-[0.18em] text-light-text/60 hidden lg:block">
            Scroll to reveal each facet
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {fourFacetsContent.facets.map((facet, idx) => (
            <div
              key={facet.id}
              ref={(el) => {
                if (el) cardsRef.current[idx] = el;
              }}
              className="h-full"
            >
              <TiltCard
                glowColor={glowMap[facet.accent]}
                className="h-full p-5 sm:p-6"
              >
                <div className="flex flex-col h-full gap-5">
                  <div className="relative h-44 sm:h-48 w-full overflow-hidden rounded-2xl border border-rose-gold/25">
                    <Image
                      src={facet.image}
                      alt={facet.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-wine-black/85 via-wine-black/25 to-transparent" />
                    <span className="absolute bottom-3 left-3 rounded-full border border-rose-gold/45 bg-wine-black/80 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-rose-gold backdrop-blur-md">
                      {facet.subtitle}
                    </span>
                  </div>

                  <div className="flex-1 space-y-2.5">
                    <h3 className="font-serif text-2xl sm:text-3xl text-light-text">
                      {facet.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-light-text/78">
                      {facet.description}
                    </p>
                  </div>

                  <div className="pt-1">
                    {facet.external ? (
                      <a
                        href={facet.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-sweep text-xs uppercase tracking-[0.18em] text-hot-pink"
                      >
                        <span>Learn More</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link
                        href={facet.href}
                        className="link-sweep text-xs uppercase tracking-[0.18em] text-hot-pink"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
