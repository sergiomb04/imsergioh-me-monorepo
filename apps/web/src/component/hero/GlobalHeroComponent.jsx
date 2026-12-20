"use client";

import { createContext, useContext } from "react";
import {
  getHeroGradientPreset,
  getHeroTextGradient,
} from "@/component/hero/heroThemes";

const HeroContext = createContext({
  gradient: "section",
  preset: null,
});

export function useHeroTheme() {
  return useContext(HeroContext);
}

export function HeroHighlight({ children, gradient, className, ...props }) {
  const context = useHeroTheme();
  const themeName = gradient || context.gradient;
  const gradientClass = getHeroTextGradient(themeName);

  return (
    <span className={mergeClasses(gradientClass, className)} {...props}>
      {children}
    </span>
  );
}

const HERO_VARIANTS = {
  home: {
    containerClassName:
      "relative w-full pt-16 pb-12 sm:pt-24 sm:pb-16 isolate overflow-hidden",
    contentClassName:
      "relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6",
    titleClassName:
      "font-montserrat text-4xl sm:text-5xl md:text-[3.5rem] font-bold tracking-tight text-white leading-[1.12] max-w-4xl",
    subtitleClassName:
      "text-zinc-300 text-lg sm:text-xl font-normal leading-relaxed max-w-2xl",
  },
  section: {
    containerClassName:
      "relative w-full pt-14 pb-10 sm:pt-18 sm:pb-12 isolate overflow-hidden border-b border-zinc-900/80",
    contentClassName:
      "relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4",
    titleClassName:
      "font-montserrat text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white",
    subtitleClassName:
      "text-zinc-300 text-base sm:text-lg font-normal leading-relaxed max-w-2xl",
  },
  projects: {
    containerClassName:
      "relative w-full pt-14 pb-10 sm:pt-18 sm:pb-12 isolate overflow-hidden border-b border-zinc-900/80",
    contentClassName:
      "relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4",
    titleClassName:
      "font-montserrat text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white",
    subtitleClassName:
      "text-zinc-300 text-base sm:text-lg font-normal leading-relaxed max-w-2xl",
  },
};

function mergeClasses(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function GlobalHeroComponent({
  variant = "section",
  gradient,
  eyebrow,
  containerClassName,
  backgroundClassName,
  backgroundStyle,
  contentClassName,
  title,
  highlight,
  titleClassName,
  subtitle,
  subtitleClassName,
  actions,
}) {
  const selectedVariant = HERO_VARIANTS[variant] || HERO_VARIANTS.section;
  const activeGradient = gradient || variant;
  const gradientPreset = getHeroGradientPreset(activeGradient);

  const finalStyle = backgroundStyle || {
    background: gradientPreset.background,
  };

  return (
    <HeroContext.Provider
      value={{ gradient: activeGradient, preset: gradientPreset }}
    >
      <header
        className={mergeClasses(
          selectedVariant.containerClassName,
          containerClassName
        )}
      >
        <div
          className={mergeClasses(
            "absolute inset-0 pointer-events-none",
            backgroundClassName
          )}
          style={finalStyle}
          aria-hidden="true"
        />

        <div
          className={mergeClasses(
            selectedVariant.contentClassName,
            contentClassName
          )}
        >
          {eyebrow && (
            <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-zinc-400">
              {eyebrow}
            </p>
          )}

          <h1
            className={mergeClasses(
              selectedVariant.titleClassName,
              titleClassName
            )}
          >
            {title}
            {highlight && (
              <>
                {" "}
                <HeroHighlight>{highlight}</HeroHighlight>
              </>
            )}
          </h1>

          {subtitle && (
            <div
              className={mergeClasses(
                selectedVariant.subtitleClassName,
                subtitleClassName
              )}
            >
              {subtitle}
            </div>
          )}

          {actions && <div className="pt-2">{actions}</div>}
        </div>
      </header>
    </HeroContext.Provider>
  );
}

GlobalHeroComponent.Highlight = HeroHighlight;
