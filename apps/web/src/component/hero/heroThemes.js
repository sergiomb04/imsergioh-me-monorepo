/**
 * Minimalist ambient presets for page headers.
 * Low saturation and calm cool tones to complement the scroll ambient gradient.
 */

export const HERO_GRADIENT_PRESETS = {
  home: {
    name: "Home",
    background:
      "radial-gradient(ellipse 70% 60% at 30% 15%, rgba(99, 102, 241, 0.10) 0%, rgba(56, 189, 248, 0.04) 55%, transparent 100%)",
    textGradientClassName: "text-white",
  },
  projects: {
    name: "Projects",
    background:
      "radial-gradient(ellipse 70% 60% at 30% 15%, rgba(56, 189, 248, 0.09) 0%, rgba(99, 102, 241, 0.04) 55%, transparent 100%)",
    textGradientClassName: "text-white",
  },
  about: {
    name: "About",
    background:
      "radial-gradient(ellipse 70% 60% at 30% 15%, rgba(148, 163, 184, 0.09) 0%, rgba(99, 102, 241, 0.04) 55%, transparent 100%)",
    textGradientClassName: "text-white",
  },
  section: {
    name: "Section Default",
    background:
      "radial-gradient(ellipse 70% 60% at 30% 15%, rgba(99, 102, 241, 0.08) 0%, transparent 80%)",
    textGradientClassName: "text-white",
  },
};

export function getHeroTextGradient(presetName) {
  const preset = getHeroGradientPreset(presetName);
  return preset?.textGradientClassName || "text-white";
}

export function getHeroGradientPreset(presetName) {
  return (
    HERO_GRADIENT_PRESETS[presetName] ||
    HERO_GRADIENT_PRESETS.section ||
    HERO_GRADIENT_PRESETS.home
  );
}
