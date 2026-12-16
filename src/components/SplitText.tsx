"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SplitTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  stagger?: number;
  animateOnLoad?: boolean;
  highlightWords?: string[];
}

export function SplitText({
  text,
  className = "",
  as: Tag = "h1",
  delay = 0.05,
  stagger = 0.06,
  animateOnLoad = false,
  highlightWords = [],
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const words = text.trim().split(/\s+/);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      const wordEls = el.querySelectorAll<HTMLElement>(".split-word");
      if (!wordEls.length) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        gsap.set(wordEls, { yPercent: 0, opacity: 1, clearProps: "transform" });
        return;
      }

      el.classList.add("js-ready");

      const toVars: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.78,
        delay,
        stagger,
        ease: "power3.out",
        clearProps: "transform",
      };

      if (!animateOnLoad) {
        toVars.scrollTrigger = {
          trigger: el,
          start: "top 85%",
          once: true,
        };
      }

      const tween = gsap.fromTo(
        wordEls,
        { yPercent: 110, opacity: 0 },
        toVars
      );

      return () => {
        tween.kill();
      };
    },
    { scope: containerRef, dependencies: [text, animateOnLoad, delay, stagger] }
  );

  // Safety net: if animation hasn't completed or triggered after 2.5s when in/near view, force visible
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const timer = window.setTimeout(() => {
      const wordEls = el.querySelectorAll<HTMLElement>(".split-word");
      const anyHidden = Array.from(wordEls).some(
        (w) => parseFloat(getComputedStyle(w).opacity) < 0.95
      );
      if (anyHidden) {
        const rect = el.getBoundingClientRect();
        // Force visible if it's already in or above the viewport, or if it's hero
        if (animateOnLoad || rect.top < window.innerHeight * 1.15) {
          gsap.to(wordEls, {
            yPercent: 0,
            opacity: 1,
            duration: 0.35,
            overwrite: true,
            clearProps: "transform",
          });
        }
      }
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [animateOnLoad, text]);

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      aria-label={text}
      className={className}
    >
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, "").toLowerCase();
        const isHighlighted = highlightWords.some(
          (hw) => hw.toLowerCase() === clean
        );
        return (
          <Fragment key={`${word}-${idx}`}>
            <span
              aria-hidden="true"
              className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
            >
              <span
                className={`split-word inline-block will-change-transform ${
                  isHighlighted ? "text-shimmer" : ""
                }`}
              >
                {word}
              </span>
            </span>
            {idx < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </Tag>
  );
}
