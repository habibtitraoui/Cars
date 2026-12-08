/**
 * Uilora — "Glow Orb" (a soft ambient light that follows the cursor
 * with gentle easing — the Vercel-style effect). Vendored from the
 * Uilora registry (uilora.com/r/.../glow-orb.json) and adapted for
 * OBSIDIAN: ambient orb only (the preview's dot-cursor and demo markup
 * removed), champagne-gold default, hidden until the follow loop starts,
 * and never started for coarse pointers or reduced-motion users.
 */
"use client";

import React, { useRef, useEffect } from "react";

interface GlowOrbProps {
    color?: string;
    size?: number;
    className?: string;
}

export const GlowOrb = ({
    color = "#d4a84f",
    size = 560,
    className,
}: GlowOrbProps) => {
    const orbRef = useRef<HTMLDivElement | null>(null);
    const pos = useRef({ x: 0, y: 0 });
    const target = useRef({ x: 0, y: 0 });
    const rafRef = useRef(0);

    useEffect(() => {
        const finePointer = window.matchMedia("(pointer: fine)").matches;
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        if (!finePointer || reduceMotion) return;

        pos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        target.current = { ...pos.current };

        const onMove = (e: MouseEvent) => {
            target.current.x = e.clientX;
            target.current.y = e.clientY;
        };
        window.addEventListener("mousemove", onMove);

        const animate = () => {
            // Uilora's 0.06 easing: a soft, organic lag that feels premium.
            pos.current.x += (target.current.x - pos.current.x) * 0.06;
            pos.current.y += (target.current.y - pos.current.y) * 0.06;

            if (orbRef.current) {
                orbRef.current.style.left = `${pos.current.x - size / 2}px`;
                orbRef.current.style.top = `${pos.current.y - size / 2}px`;
            }
            rafRef.current = requestAnimationFrame(animate);
        };
        rafRef.current = requestAnimationFrame(animate);
        // Fade in via the DOM (external system) — no React state needed.
        if (orbRef.current) orbRef.current.style.opacity = "1";

        return () => {
            window.removeEventListener("mousemove", onMove);
            cancelAnimationFrame(rafRef.current);
        };
    }, [size]);

    return (
        <div
            aria-hidden="true"
            className={`pointer-events-none fixed inset-0 z-30 overflow-hidden ${
                className ?? ""
            }`.trim()}
        >
            <div
                ref={orbRef}
                style={{
                    position: "absolute",
                    width: size,
                    height: size,
                    left: "50%",
                    top: "50%",
                    marginLeft: -size / 2,
                    marginTop: -size / 2,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${color}1f 0%, ${color}0d 38%, transparent 65%)`,
                    opacity: 0,
                    transition: "opacity 0.8s ease",
                    willChange: "left, top",
                }}
            />
        </div>
    );
};

export default GlowOrb;
