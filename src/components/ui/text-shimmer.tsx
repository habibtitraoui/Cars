"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";
import React, { useMemo } from "react";

export type TextShimmerProps = {
  children: string;
  as?: React.ElementType;
  className?: string;
  duration?: number;
  spread?: number;
  delay?: number;
  repeatDelay?: number;
};

// Static tag map — avoids creating motion components during render.
const MOTION_TAGS = {
  p: motion.p,
  span: motion.span,
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  strong: motion.strong,
  em: motion.em,
  li: motion.li,
  label: motion.label,
} as const;

const TextShimmer = ({
  children,
  as: Component = "p",
  className,
  duration = 2,
  spread = 2,
  delay = 0,
  repeatDelay = 0,
}: TextShimmerProps) => {
  const MotionComponent =
    MOTION_TAGS[Component as keyof typeof MOTION_TAGS] ?? motion.span;
  const reduceMotion = useReducedMotion();

  const dynamicSpread = useMemo(() => {
    return children.length * spread;
  }, [children, spread]);

  // Reduced motion: hold the text still, keep the champagne base colour.
  if (reduceMotion) {
    return (
      <MotionComponent
        className={cn("relative inline-block", className)}
        style={
          {
            color: "var(--base-color, #d4a84f)",
          } as React.CSSProperties
        }
      >
        {children}
      </MotionComponent>
    );
  }

  return (
    <MotionComponent
      className={cn(
        "relative inline-block bg-size-[250%_100%,auto] bg-clip-text",
        // OBSIDIAN defaults: champagne base with a warm ivory glint.
        "text-transparent [--base-color:#d4a84f] [--base-gradient-color:#fdf0d5]",
        "[background-repeat:no-repeat,padding-box] [--bg:linear-gradient(90deg,#0000_calc(50%-var(--spread)),var(--base-gradient-color),#0000_calc(50%+var(--spread)))]",
        className,
      )}
      initial={{ backgroundPosition: "105% center" }}
      animate={{ backgroundPosition: "-5% center" }}
      transition={{
        repeat: Number.POSITIVE_INFINITY,
        duration,
        ease: "linear",
        delay,
        repeatDelay,
      }}
      style={
        {
          "--spread": `${dynamicSpread}px`,
          backgroundImage: `var(--bg), linear-gradient(var(--base-color), var(--base-color))`,
        } as React.CSSProperties
      }
    >
      {children}
    </MotionComponent>
  );
};

export default React.memo(TextShimmer);
