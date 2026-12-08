/**
 * Vengeance UI — "Stagger Text" (word/letter rise-on-view).
 * Vendored from the @vengeanceui shadcn registry, adapted for OBSIDIAN:
 * honours prefers-reduced-motion by rendering the text statically, and
 * waits for the shared `entrance` signal (preloader / curtain lift)
 * before playing so above-the-fold headings are not animated unseen.
 * https://github.com/Ashutoshx7/VengeanceUI
 */
'use client'
import React from "react";
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { entrance } from "@/lib/entrance";

const EASE = [0.22, 1, 0.36, 1] as const;

const container = (stagger: number, delay: number) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

const item = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 0.6, ease: EASE },
  },
};

const TextAnimation = ({
  children,
  delay = 0,
  divideBy = "word",
}: {
  children: React.ReactNode;
  delay?: number;
  divideBy?: "word" | "letter";
}) => {
  const reduceMotion = useReducedMotion();
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => entrance.subscribe(() => setReady(true)), []);

  // Hooks above must run unconditionally; only then branch on content.
  if (typeof children !== "string") {
    if (typeof children === "number" || typeof children === "boolean") {
      children = String(children);
    } else {
      console.warn("TextAnimation only supports plain text/string children.");
      return <>{children}</>;
    }
  }

  const text = children as string;

  // Reduced motion: no masked rise, just the words.
  if (reduceMotion) {
    return <span style={{ display: "inline-block" }}>{text}</span>;
  }

  const parts =
    divideBy === "letter" ? text.split("") : text.split(" ");
  const stagger = divideBy === "letter" ? 0.02 : 0.05;
  const show = ready && inView;

  return (
    <motion.span
      ref={ref}
      variants={container(stagger, delay)}
      initial="hidden"
      animate={show ? "show" : "hidden"}
      style={{ display: "inline-block" }}
    >
      {parts.map((part, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden relative"
          style={{ verticalAlign: "top" }}
        >
          <motion.span
            variants={item}
            className="inline-block will-change-transform"
          >
            {divideBy === "letter"
              ? part === " "
                ? "\u00A0"
                : part
              : part + "\u00A0"}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

export default TextAnimation;
