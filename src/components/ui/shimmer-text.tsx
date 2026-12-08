/**
 * Uilora — "Shimmer Text" (a glint sweeps across the text like light
 * reflecting off metal). Vendored from the Uilora registry
 * (uilora.com/r/.../shimmer-text.json) and adapted for OBSIDIAN:
 * className passthrough, unique keyframe ids, and a static render
 * under prefers-reduced-motion.
 */
"use client";

import React, { useId } from "react";

interface ShimmerTextProps {
    text?: string;
    color?: string;
    /** Extra classes for the glinting <span> (font, tracking, size…). */
    className?: string;
}

export const ShimmerText = ({
    text = "LUMINOUS",
    color = "#d4a84f",
    className,
}: ShimmerTextProps) => {
    const uid = useId().replace(/:/g, "");
    const id = `shimmer-${uid}`;

    return (
        <>
            <style>{`
                @keyframes ${id}-sweep {
                    0%   { background-position: -300% center; }
                    100% { background-position: 300% center; }
                }
                .${id} {
                    background: linear-gradient(
                        105deg,
                        ${color}55 0%,
                        ${color}55 30%,
                        #ffffff 48%,
                        #ffffff 52%,
                        ${color}55 70%,
                        ${color}55 100%
                    );
                    background-size: 300% auto;
                    -webkit-background-clip: text;
                    background-clip: text;
                    -webkit-text-fill-color: transparent;
                    animation: ${id}-sweep 3.5s linear infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                    .${id} { animation: none; }
                }
            `}</style>
            <span className={`${id} ${className ?? ""}`.trim()} dir="ltr">
                {text}
            </span>
        </>
    );
};

export default ShimmerText;
