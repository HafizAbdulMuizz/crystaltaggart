"use client";

import { useEffect, useRef } from "react";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hasFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!hasFinePointer || prefersReducedMotion) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let hoveringInteractive = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.opacity = "1";
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = "1";
      }
      const target = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(
        target?.closest("a, button, [role='button'], [data-cursor='hover']")
      );
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        const scale = hoveringInteractive ? 1.65 : 1;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
        ringRef.current.style.borderColor = hoveringInteractive
          ? "rgba(255, 95, 162, 0.85)"
          : "rgba(232, 180, 160, 0.45)";
        ringRef.current.style.backgroundColor = hoveringInteractive
          ? "rgba(176, 32, 111, 0.16)"
          : "transparent";
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] hidden overflow-hidden md:block"
    >
      <div
        ref={ringRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 h-9 w-9 rounded-full border transition-[border-color,background-color] duration-200 will-change-transform"
      />
      <div
        ref={dotRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-hot-pink shadow-[0_0_12px_rgba(255,95,162,0.9)] will-change-transform"
      />
    </div>
  );
}
