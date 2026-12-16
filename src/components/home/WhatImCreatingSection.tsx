"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SplitText } from "@/components/SplitText";
import { TiltCard } from "@/components/TiltCard";
import { siteConfig, whatImCreatingContent } from "@/content/site";

const bentoMeta: Record<
  string,
  { number: string; image: string; alt: string; gridClass: string }
> = {
  "reading-and-ideas": {
    number: "01",
    image: siteConfig.images.philosophers,
    alt: "Reading & Ideas — Philosophy and innovation",
    gridClass: "lg:col-span-7 lg:row-span-2 min-h-[360px] lg:min-h-[480px]",
  },
  "ai-entrepreneurs": {
    number: "02",
    image: siteConfig.images.aiGenius,
    alt: "AI Entrepreneurs Community",
    gridClass: "lg:col-span-5 min-h-[230px]",
  },
  "recent-articles": {
    number: "03",
    image: siteConfig.images.seekingSingularity,
    alt: "Recent Articles on consciousness and ethical AI",
    gridClass: "lg:col-span-5 min-h-[230px]",
  },
  "archimedes-lever": {
    number: "04",
    image: siteConfig.images.archimedes,
    alt: "Archimedes Lever — The Wisdom Economy",
    gridClass: "lg:col-span-12 min-h-[260px]",
  },
};

export function WhatImCreatingSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-berry via-wine-surface to-wine-black py-24 sm:py-32 text-light-text">
      {/* Pink glow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-[420px] w-[420px] rounded-full bg-raspberry/25 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 h-[360px] w-[360px] rounded-full bg-hot-pink/18 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl space-y-3 mb-14">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.24em] text-rose-gold font-semibold">
              {whatImCreatingContent.eyebrow}
            </p>
          </Reveal>
          <SplitText
            as="h2"
            text={whatImCreatingContent.title}
            highlightWords={["Creating"]}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl text-light-text"
          />
        </div>

        {/* Bento Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {whatImCreatingContent.items.map((item, idx) => {
            const meta = bentoMeta[item.id] ?? {
              number: `0${idx + 1}`,
              image: siteConfig.images.heroBg,
              alt: item.title,
              gridClass: "lg:col-span-6 min-h-[260px]",
            };

            const cardInner = (
              <TiltCard
                glowColor="rgba(255, 95, 162, 0.28)"
                className="group h-full transition-transform duration-500 hover:-translate-y-1.5"
              >
                <div className="relative h-full w-full overflow-hidden rounded-3xl p-7 sm:p-9 flex flex-col justify-between">
                  {/* Background Image + Wine-Black to Raspberry Overlay */}
                  <Image
                    src={meta.image}
                    alt={meta.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-wine-black via-wine-black/78 to-raspberry/35 transition-opacity duration-500 group-hover:opacity-95"
                  />

                  {/* Top Row: Glass Label Chip + Outline Numeral */}
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <span className="inline-flex items-center rounded-full border border-rose-gold/40 bg-wine-black/55 px-3.5 py-1 text-[11px] uppercase tracking-[0.18em] text-rose-gold backdrop-blur-md">
                      {item.tag}
                    </span>
                    <span
                      aria-hidden="true"
                      className="outline-rose-gold font-serif text-5xl sm:text-6xl leading-none select-none"
                    >
                      {meta.number}
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="relative z-10 mt-10 space-y-3 max-w-xl">
                    <h3 className="font-serif text-3xl sm:text-4xl text-light-text">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-light-text/82">
                      {item.description}
                    </p>

                    <div className="pt-2">
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-rose-gold/45 bg-wine-black/55 px-4 py-2 text-xs uppercase tracking-[0.16em] text-light-text backdrop-blur-md transition-all group-hover:border-hot-pink group-hover:bg-pink-primary"
                        >
                          <span>{item.ctaLabel}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="inline-flex items-center gap-2 rounded-full border border-rose-gold/45 bg-wine-black/55 px-4 py-2 text-xs uppercase tracking-[0.16em] text-light-text backdrop-blur-md transition-all group-hover:border-hot-pink group-hover:bg-pink-primary"
                        >
                          <span>{item.ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </TiltCard>
            );

            return (
              <Reveal
                key={item.id}
                delay={idx * 0.1}
                className={meta.gridClass}
              >
                {cardInner}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
