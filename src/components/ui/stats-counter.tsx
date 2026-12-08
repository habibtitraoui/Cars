/**
 * Vengeance UI — "Stats Counter" (count-up on scroll into view).
 * Vendored from the @vengeanceui shadcn registry, adapted for OBSIDIAN:
 * groups thousands with Intl (en-US) so "1,400+" keeps the editorial
 * digit style used across the site, and snaps to the final value when
 * prefers-reduced-motion is set.
 * https://github.com/Ashutoshx7/VengeanceUI
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatsCounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export default function StatsCounter({
  value,
  duration = 1.5,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: StatsCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: duration * 1000, bounce: 0 });
  const [displayValue, setDisplayValue] = useState(0);

  // Reduced motion: render the final number directly, no springs.
  const shown = reduceMotion ? value : displayValue;

  useEffect(() => {
    if (reduceMotion) return;
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) return;
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(latest);
    });
    return unsubscribe;
  }, [springValue, reduceMotion]);

  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(shown);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
