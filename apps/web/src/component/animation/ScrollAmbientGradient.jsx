"use client";

import { useEffect, useRef } from "react";

/**
 * Ambient radial gradient background that glides smoothly on vertical scroll (down & up).
 * Uses pure CSS radial-gradients and GPU-composited transform/opacity (zero filter blur cost,
 * zero idle CPU/GPU usage when scroll settles).
 */
export default function ScrollAmbientGradient() {
  const primaryRef = useRef(null);
  const secondaryRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    let targetY = window.scrollY || 0;
    let currentY = targetY;
    let rafId = null;

    const applyTransforms = (scrollValue) => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        800
      );
      const progress = Math.min(Math.max(scrollValue / maxScroll, 0), 1);

      // Smooth bidirectional wave & vertical drift on scroll down and up
      const wave = Math.sin(progress * Math.PI * 1.5);
      const primaryX = wave * 48;
      const primaryY = progress * 180 - (scrollValue % 1200) * 0.04;
      const primaryScale = 1 + Math.sin(progress * Math.PI) * 0.08;

      const secondaryX = -wave * 56;
      const secondaryY = -progress * 150;
      const secondaryOpacity = 0.55 + Math.sin(progress * Math.PI) * 0.35;

      if (primaryRef.current) {
        primaryRef.current.style.transform = `translate3d(${primaryX.toFixed(
          1
        )}px, ${primaryY.toFixed(1)}px, 0) scale(${primaryScale.toFixed(3)})`;
      }

      if (secondaryRef.current) {
        secondaryRef.current.style.transform = `translate3d(${secondaryX.toFixed(
          1
        )}px, ${secondaryY.toFixed(1)}px, 0)`;
        secondaryRef.current.style.opacity = secondaryOpacity.toFixed(3);
      }
    };

    const tick = () => {
      const diff = targetY - currentY;

      if (Math.abs(diff) < 0.4) {
        currentY = targetY;
        applyTransforms(currentY);
        rafId = null;
        return;
      }

      currentY += diff * 0.1;
      applyTransforms(currentY);
      rafId = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      targetY = window.scrollY || 0;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    applyTransforms(currentY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top cool slate-indigo ambient light */}
      <div
        ref={primaryRef}
        className="absolute -top-48 left-1/2 -ml-[26rem] h-[42rem] w-[52rem] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(99, 102, 241, 0.13) 0%, rgba(56, 189, 248, 0.06) 42%, transparent 72%)",
        }}
      />

      {/* Lower counter-drifting cool slate wash */}
      <div
        ref={secondaryRef}
        className="absolute -bottom-56 right-1/4 -mr-[22rem] h-[38rem] w-[46rem] rounded-full opacity-60 will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(56, 189, 248, 0.08) 0%, rgba(148, 163, 184, 0.05) 45%, transparent 72%)",
        }}
      />
    </div>
  );
}
