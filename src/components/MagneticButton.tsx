"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface MagneticButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "wine";
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.24;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.24;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const variantClasses =
    variant === "primary"
      ? "bg-pink-primary text-light-text font-semibold shadow-[0_12px_36px_-10px_rgba(255,95,162,0.62)] hover:shadow-[0_16px_42px_-8px_rgba(255,95,162,0.78)]"
      : variant === "wine"
      ? "bg-wine-black text-light-text border border-berry/35 hover:bg-berry shadow-[0_12px_30px_-12px_rgba(26,6,20,0.48)]"
      : "bg-white/[0.06] text-light-text border border-rose-gold/55 hover:border-hot-pink hover:bg-hot-pink/15 backdrop-blur-md";

  const sharedProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    "aria-label": ariaLabel,
    style: shouldReduceMotion
      ? undefined
      : {
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        },
    className: `group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm tracking-wide transition-[transform,background-position,border-color,background-color,box-shadow] duration-300 ease-out ${variantClasses} ${className}`,
  };

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...sharedProps}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} {...sharedProps}>
      {content}
    </Link>
  );
}
