/**
 * Forge UI — " Text Reveal " (word-by-word blur reveal on mount).
 * Vendored from the forgeui.in shadcn registry, adapted for OBSIDIAN:
 * `as` tag support (so the masthead keeps a real <h1>), logical
 * word spacing for RTL, and an instant render under reduced motion.
 * https://github.com/AmanShakya0018/forgeui
 */
"use client";

import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { motion, stagger, useAnimate, useReducedMotion } from "motion/react";
import { entrance } from "@/lib/entrance";

const TextReveal = ({
  text,
  className,
  filter = true,
  duration = 0.5,
  staggerDelay = 0.2,
  as: Component = "div",
}: {
  text: string;
  className?: string;
  filter?: boolean;
  duration?: number;
  staggerDelay?: number;
  as?: React.ElementType;
}) => {
  const [scope, animate] = useAnimate();
  const reduceMotion = useReducedMotion();
  const textArray = text.split(" ");

  // The root only hosts the scope ref — the spans do the animating, so a
  // plain element keeps <h1>/<p> semantics without motion's typing.
  const Tag = Component as "div";

  useEffect(() => {
    if (reduceMotion) return;
    // Wait for the preloader / page-transition curtain to lift so the
    // reveal is actually seen (single-flight signal shared with GSAP).
    const unsubscribe = entrance.subscribe(() => {
      animate(
        "span",
        {
          opacity: 1,
          filter: filter ? "blur(0px)" : "none",
        },
        {
          duration: duration,
          delay: stagger(staggerDelay),
          ease: "easeOut",
        },
      );
    });
    return unsubscribe;
  }, [animate, duration, filter, staggerDelay, reduceMotion]);

  return (
    <Tag ref={scope as React.Ref<HTMLDivElement>} className={cn("leading-normal", className)}>
      {textArray.map((word, idx) => {
        return (
          <motion.span
            key={word + idx}
            className="inline-block"
            style={{
              filter: filter && !reduceMotion ? "blur(8px)" : "none",
              marginInlineEnd: "0.25rem",
              opacity: reduceMotion ? 1 : 0,
            }}
          >
            {word}
          </motion.span>
        );
      })}
    </Tag>
  );
};

export default TextReveal;
