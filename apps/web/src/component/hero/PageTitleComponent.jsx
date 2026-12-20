"use client";

import GlobalHeroComponent from "@/component/hero/GlobalHeroComponent";
import PrimaryButton from "@/component/button/PrimaryButton";
import { ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

export default function PageTitleComponent() {
  return (
    <GlobalHeroComponent
      variant="home"
      gradient="home"
      eyebrow="SergioHub — Portafolio & Laboratorio"
      title="Desarrollo backend en Java, aplicaciones web y sistemas en tiempo real."
      subtitle="Espacio personal donde comparto herramientas, experimentos interactivos y arquitecturas creadas con Java, Next.js y WebSockets."
      actions={
        <div className="flex flex-wrap items-center gap-3.5">
          <PrimaryButton href="/projects" className="px-5 py-2.5 text-sm sm:text-base">
            <span>Explorar proyectos</span>
            <ArrowRight className="h-4 w-4" />
          </PrimaryButton>

          <PrimaryButton
            href="/about"
            variant="secondary"
            className="px-5 py-2.5 text-sm sm:text-base"
          >
            <span>Sobre mí</span>
          </PrimaryButton>

          <a
            href="https://github.com/sergiomb04"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm sm:text-base font-medium text-zinc-300 transition-colors hover:text-white"
          >
            <FaGithub className="h-5 w-5" />
            <span>GitHub</span>
          </a>
        </div>
      }
    />
  );
}
