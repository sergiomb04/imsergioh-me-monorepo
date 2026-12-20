"use client";

import Link from "next/link";
import PhotoArticle from "@/component/article/PhotoArticle";
import SubprojectArticle from "@/component/article/SubprojectArticle";
import PageTitleComponent from "@/component/hero/PageTitleComponent";
import ArticleAnimation from "@/component/animation/ArticleAnimation";
import PrimaryButton from "@/component/button/PrimaryButton";
import {
  Code2,
  Cpu,
  Zap,
  Layers,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { FaDiscord } from "react-icons/fa6";

export default function App() {
  const featurePillars = [
    {
      icon: Code2,
      title: "Java & Backend",
      description:
        "Arquitecturas de alto rendimiento, lógica concurrente, servicios y plugins.",
    },
    {
      icon: Cpu,
      title: "Next.js & Frontend",
      description:
        "Interfaces reactivas, rápidas y cuidadas con React y Tailwind CSS.",
    },
    {
      icon: Zap,
      title: "Tiempo Real",
      description:
        "Comunicación bidireccional y sincronización de estado en vivo por WebSockets.",
    },
    {
      icon: Layers,
      title: "Enfoque Práctico",
      description:
        "Prototipado ágil, código mantenible y foco en resolver problemas reales.",
    },
  ];

  return (
    <>
      <PageTitleComponent />

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-4 pb-20 sm:gap-20 sm:px-6 lg:px-8">
        {/* Core Capabilities */}
        <ArticleAnimation>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {featurePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-zinc-800/80 bg-zinc-900/25 p-5 transition-colors duration-200 hover:border-zinc-700/80 hover:bg-zinc-900/40"
                >
                  <Icon className="mb-3 h-4 w-4 text-zinc-400" />
                  <h2 className="text-sm font-semibold text-white">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </ArticleAnimation>

        {/* Featured Projects */}
        <section className="flex flex-col gap-6">
          <ArticleAnimation>
            <div className="flex items-end justify-between gap-4 border-b border-zinc-800/80 pb-3">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-white">
                  Proyectos destacados
                </h2>
                <p className="mt-0.5 text-xs sm:text-sm text-zinc-500">
                  Herramientas, frameworks y demos interactivas activas.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-400 transition-colors hover:text-white group"
              >
                <span>Ver todos</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </ArticleAnimation>

          <SubprojectArticle
            redirect="https://github.com/sergiomb04/LiveState"
            backgroundImgUrl="/img/example/live-state.png"
            title="LiveState Framework"
            subtitle="Next.js ⟷ Java WebSockets"
            tags={["Java", "Next.js", "WebSockets", "Fullstack"]}
            description="Framework para crear experiencias interactivas en tiempo real sincronizando Next.js en el frontend con Java en el backend."
            buttonText="Ver en GitHub"
            secondaryLink="/projects"
            secondaryText="Más proyectos"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <SubprojectArticle
              compact
              redirect="/projects/interactive-chat"
              backgroundImgUrl="/img/example/chat.png"
              title="Chat Interactivo"
              tags={["WebSockets", "Tiempo real"]}
              description="Sala de chat global en tiempo real para conversar al instante con las personas conectadas."
              buttonText="Abrir chat"
            />

            <SubprojectArticle
              compact
              redirect="https://blog.imsergioh.me/Herramienta-Blog-Gratuita/Introducci%C3%B3n-a-Articles-Web"
              backgroundImgUrl="/img/example/blog.png"
              title="Blog de Artículos"
              tags={["Markdown", "Documentación"]}
              description="Plataforma ligera para alojar y leer documentación técnica y notas en formato Markdown."
              buttonText="Leer artículos"
            />
          </div>
        </section>

        {/* Editorial Story */}
        <section className="flex flex-col gap-14 border-t border-zinc-900 pt-12">
          <PhotoArticle
            badge="Trayectoria • +8 años"
            title="De servidores de Minecraft a arquitecturas web modernas"
            description="Empecé por curiosidad investigando cómo funcionaban los servidores y plugins de Minecraft. Desde entonces me he especializado en Java a nivel avanzado y en el desarrollo de aplicaciones web rápidas y escalables."
            highlights={[
              "Backend en Java, concurrencia y sistemas distribuidos",
              "Aplicaciones web modernas con React y Next.js",
              "Integración de WebSockets, APIs REST y bases de datos NoSQL",
            ]}
            imgSrc="/img/code.jpg"
            imgAlt="Entorno de desarrollo"
          />

          <PhotoArticle
            imgToRight
            badge="Perfil • Suiza"
            title="Sergio, 22 años"
            description="Español residiendo en Suiza desde hace más de 13 años. Disfruto resolviendo retos lógicos, creando herramientas prácticas y compartiendo aprendizajes con la comunidad."
            highlights={[
              "Aprendizaje autodidacta orientado a soluciones reales",
              "Divulgación técnica en el canal SergiohDev",
            ]}
            imgSrc="/img/yo.png"
            imgAlt="Sergio"
          >
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors hover:text-white group"
            >
              <span>Más sobre mi trayectoria</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </PhotoArticle>
        </section>

        {/* Minimal Contact / Discord CTA */}
        <ArticleAnimation>
          <section className="flex flex-col items-start justify-between gap-5 rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold tracking-tight text-white">
                ¿Tienes una idea o quieres charlar?
              </h2>
              <p className="text-sm text-zinc-400">
                Pásate por Discord para hablar de código, compartir ideas o
                seguir nuevos proyectos.
              </p>
            </div>

            <PrimaryButton
              href="https://discord.gg/B6nxVFaZuq"
              className="shrink-0"
            >
              <FaDiscord className="h-4 w-4" />
              <span>Unirse a Discord</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-70" />
            </PrimaryButton>
          </section>
        </ArticleAnimation>
      </div>
    </>
  );
}
