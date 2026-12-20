"use client";

import Image from "next/image";
import GlobalHeroComponent from "@/component/hero/GlobalHeroComponent";
import PrimaryButton from "@/component/button/PrimaryButton";
import ArticleAnimation from "@/component/animation/ArticleAnimation";
import TechStackSection from "@/component/stack/TechStackSection";
import { usePersonalStats } from "@/lib/personalStats";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaDiscord } from "react-icons/fa6";
import HideWhenInGuild from "@/component/discord/HideWhenInGuild";

export default function AboutMePage() {
  const { age, yearsCoding } = usePersonalStats();

  const journeyMilestones = [
    {
      id: "01",
      era: "Inicios & Pasión",
      title: "De plugins de Minecraft a arquitecturas backend",
      description:
        `Todo empezó hace más de ${yearsCoding} años investigando cómo funcionaban los servidores y plugins de Minecraft por pura curiosidad. Con el tiempo profundicé en Java avanzado, sistemas concurrentes y desarrollo web moderno.`,
      highlights: [
        "Especialización en Java y servicios backend eficientes",
        "Divulgación y tutoriales técnicos en SergiohDev",
        "Foco en código limpio, rendimiento y mantenibilidad",
      ],
      imgSrc: "/img/about/sergiohdev.png",
      imgAlt: "Canal y desarrollo SergiohDev",
      link: "https://www.youtube.com/@sergiohdev",
      linkLabel: "Ver canal en YouTube",
    },
    {
      id: "02",
      era: "Entorno & Trabajo",
      title: "Claridad, orden y comunicación directa",
      description:
        "Trabajo mejor en un entorno tranquilo, con objetivos claros y comunicación directa. Entender bien el problema antes de escribir código me permite entregar soluciones sólidas y sin complejidad innecesaria.",
      highlights: [
        "Stack habitual: Java, Next.js, MongoDB, Redis y WebSockets",
        "Entorno sin distracciones orientado a la concentración",
        "Iteración ágil enfocada en resultados reales",
      ],
      imgSrc: "/img/about/setup.png",
      imgAlt: "Espacio de trabajo de Sergio",
    },
    {
      id: "03",
      era: "Tiempo Libre",
      title: "Videojuegos, estrategia y desconexión",
      description:
        "Fuera del código, los videojuegos siguen siendo mi espacio favorito para desconectar e inspirarme: desde la parte creativa y técnica de Minecraft hasta partidas tácticas en equipo.",
      highlights: [
        "Minecraft: creatividad técnica y servidores",
        "GTA: mundos abiertos e inmersión",
        "Valorant: estrategia y coordinación en equipo",
      ],
      imgSrc: "/img/about/gamer.png",
      imgAlt: "Tiempo libre y gaming",
    },
    {
      id: "04",
      era: "Mentalidad",
      title: "Aprendizaje continuo y curiosidad técnica",
      description:
        "Evito quedarme estancado en una única herramienta. Cuando una tecnología o arquitectura despierta mi interés, construyo prototipos reales hasta entender cómo funciona por dentro.",
      highlights: [
        "Formación autodidacta y práctica constante",
        "Rápida adaptación a nuevos lenguajes y entornos",
      ],
      imgSrc: "/img/about/apasionnate.png",
      imgAlt: "Aprendizaje continuo",
    },
    {
      id: "05",
      era: "Rutina Diaria",
      title: "Café antes de cada sesión de código",
      description:
        "Preparar una buena taza de café es el ritual sencillo que marca el inicio de mis mejores bloques de concentración y desarrollo.",
      highlights: [
        "Pausa breve para ordenar ideas antes de programar",
        "Compañero fijo en sesiones largas de arquitectura",
      ],
      imgSrc: "/img/about/coffee.png",
      imgAlt: "Café diario",
    },
  ];

  const quickFacts = [
    { label: "Experiencia", value: `+${yearsCoding} años` },
    { label: "Ubicación", value: "Suiza (CH)" },
    { label: "Edad", value: `${age} años` },
    { label: "Enfoque", value: "Java & Next.js" },
  ];

  return (
    <div className="flex flex-col gap-10">
      <GlobalHeroComponent
        variant="projects"
        gradient="about"
        eyebrow="Sobre mí"
        title="Trayectoria, mentalidad y forma de trabajar"
        subtitle="Un recorrido directo por cómo empecé a programar, las herramientas que utilizo en el día a día y lo que me motiva fuera de la pantalla."
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 pb-24 sm:px-6 lg:px-8">
        {/* Minimal Metadata Strip */}
        <ArticleAnimation>
          <dl className="grid grid-cols-2 gap-6 border-b border-zinc-800/80 pb-8 sm:grid-cols-4">
            {quickFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 font-montserrat text-lg sm:text-xl font-bold text-white">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </ArticleAnimation>

        {/* Tech Stack */}
        <TechStackSection title="Tecnologías & Herramientas" />

        {/* Editorial Timeline */}
        <div className="relative border-l border-zinc-800/80 pl-6 sm:pl-10 space-y-18">
          {journeyMilestones.map((item) => (
            <ArticleAnimation key={item.id}>
              <article className="relative grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-12">
                {/* Subtle Timeline Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[28.5px] top-2 h-2 w-2 rounded-full border border-zinc-500 bg-[#07090d] sm:-left-[44.5px]"
                />

                {/* Copy */}
                <div className="md:col-span-7 space-y-3.5">
                  <p className="font-mono text-xs sm:text-sm text-zinc-400">
                    {item.id} &mdash; {item.era}
                  </p>

                  <h2 className="font-montserrat text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {item.title}
                  </h2>

                  <p className="text-base sm:text-[17px] leading-relaxed text-zinc-300">
                    {item.description}
                  </p>

                  {item.highlights.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {item.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm sm:text-base text-zinc-300"
                        >
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.link && (
                    <div className="pt-2">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 transition-colors hover:text-white"
                      >
                        <span>{item.linkLabel || "Abrir enlace"}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>

                {/* Image */}
                <div className="md:col-span-5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/40">
                    <Image
                      src={item.imgSrc}
                      alt={item.imgAlt}
                      fill
                      quality={95}
                      sizes="(max-width: 640px) 100vw, 1920px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </article>
            </ArticleAnimation>
          ))}
        </div>

        {/* Calm Closing CTA */}
        <HideWhenInGuild>
          <ArticleAnimation>
            <section className="flex flex-col items-start justify-between gap-6 rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-7 sm:flex-row sm:items-center sm:p-9">
              <div className="space-y-1.5">
                <h2 className="font-montserrat text-xl sm:text-2xl font-bold tracking-tight text-white">
                  ¿Seguimos hablando?
                </h2>
                <p className="text-sm sm:text-base text-zinc-300">
                  Si quieres comentar algún proyecto, compartir ideas o charlar
                  sobre desarrollo, únete a la comunidad en Discord.
                </p>
              </div>

              <PrimaryButton
                href="https://discord.gg/B6nxVFaZuq"
                className="shrink-0"
              >
                <FaDiscord className="h-5 w-5" />
                <span>Unirse a Discord</span>
                <ExternalLink className="h-4 w-4 opacity-70" />
              </PrimaryButton>
            </section>
          </ArticleAnimation>
        </HideWhenInGuild>
      </div>
    </div>
  );
}
