"use client";

import { useEffect, useRef } from "react";

interface WaveCanvasProps {
  className?: string;
}

export function WaveCanvas({ className = "" }: WaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let scrollFactor = 0;
    let isVisible = true;
    let rafId = 0;
    let t = 0;

    const waves = [
      {
        amp: 28,
        freq: 0.0042,
        speed: 0.014,
        color: "rgba(232, 180, 160, 0.26)",
        lineWidth: 1.35,
        yOffset: 0.64,
        harmonic: 2.3,
      },
      {
        amp: 22,
        freq: 0.0065,
        speed: 0.019,
        color: "rgba(255, 95, 162, 0.24)",
        lineWidth: 1.2,
        yOffset: 0.68,
        harmonic: 3.1,
      },
      {
        amp: 16,
        freq: 0.0092,
        speed: 0.024,
        color: "rgba(224, 69, 123, 0.2)",
        lineWidth: 1,
        yOffset: 0.72,
        harmonic: 4.2,
      },
      {
        amp: 34,
        freq: 0.0028,
        speed: 0.01,
        color: "rgba(242, 206, 142, 0.14)",
        lineWidth: 1,
        yOffset: 0.62,
        harmonic: 1.7,
      },
    ];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const mxInfluence = (mouseX - 0.5) * 45;
      const myInfluence = (mouseY - 0.5) * 30;

      for (const w of waves) {
        ctx.beginPath();
        ctx.strokeStyle = w.color;
        ctx.lineWidth = w.lineWidth;

        const baseY = height * w.yOffset + myInfluence * 0.4;
        const step = width > 768 ? 6 : 10;

        for (let x = 0; x <= width; x += step) {
          const normX = x / Math.max(width, 1);
          const distFromMouse = Math.abs(normX - mouseX);
          const cursorBoost = Math.max(0, 1 - distFromMouse * 2.6) * 18;

          const primary = Math.sin(
            x * w.freq + time * w.speed + scrollFactor * 3
          );
          const gamma = Math.sin(
            x * (w.freq * w.harmonic) - time * (w.speed * 1.45)
          );
          const envelope = Math.sin(normX * Math.PI);

          const y =
            baseY +
            (primary * (w.amp + cursorBoost) + gamma * (w.amp * 0.35)) *
              envelope +
            mxInfluence * (normX - 0.5) * 0.25;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }
    };

    const loop = () => {
      if (isVisible) {
        t += 1;
        drawFrame(t);
      }
      rafId = requestAnimationFrame(loop);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        mouseX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        mouseY = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      }
    };

    const onScroll = () => {
      scrollFactor = Math.min(1.5, window.scrollY / Math.max(window.innerHeight, 1));
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    if (prefersReducedMotion) {
      drawFrame(18);
    } else {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
}
