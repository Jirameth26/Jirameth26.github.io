"use client";

import { useEffect, useRef } from "react";

export default function SpotlightCursor() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    const mql = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mql.matches || reduced.matches) return;

    const onMove = (e: MouseEvent) => {
      el.style.transform = `translate3d(${e.clientX - 480}px, ${e.clientY - 480}px, 0)`;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Wide, hardware-blurred light orb matching brittanychiang.com spread */}
      <div
        ref={glowRef}
        className="h-[960px] w-[960px] rounded-full will-change-transform"
        style={{
          transform: "translate3d(4vw, -8vh, 0)",
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.16) 0%, rgba(29, 78, 216, 0.09) 42%, rgba(29, 78, 216, 0) 72%)",
          filter: "blur(88px)",
        }}
      />
      {/* Microscopic dithering layer to prevent 8-bit banding */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.02] mix-blend-overlay"
        aria-hidden="true"
      >
        <filter id="spotlight-dither">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#spotlight-dither)" />
      </svg>
    </div>
  );
}
