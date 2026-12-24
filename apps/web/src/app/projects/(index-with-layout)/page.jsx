"use client";

import { useState, useMemo } from "react";
import SubprojectArticle from "@/component/article/SubprojectArticle";
import GlobalHeroComponent from "@/component/hero/GlobalHeroComponent";
import ArticleAnimation from "@/component/animation/ArticleAnimation";

const PROJECTS_DATA = [
  {
    id: "livestate",
    category: "frameworks",
    redirect: "https://github.com/sergiomb04/LiveState",
    backgroundImgUrl: "/img/example/livestate.png",
    title: "LiveState Framework",
    subtitle: "Next.js (React) ⟷ Java WebSockets",
    tags: ["Java", "JavaScript", "Next.js", "React", "WebSockets", "Tiempo real", "JWT"],
    description:
      "Framework para crear experiencias interactivas en tiempo real sincronizando aplicaciones Next.js en el frontend con servidores Java en el backend mediante WebSockets.",
    buttonText: "Ver en GitHub",
    secondaryLink: "https://github.com/sergiomb04/LiveState",
    secondaryText: "Repositorio",
    inProgress: false,
  },
  {
    id: "personal-website",
    category: "apps",
    redirect: "/",
    backgroundImgUrl: "/img/example/web.png",
    title: "Sitio Web Personal",
    subtitle: "Presentación profesional y proyectos",
    tags: ["Java", "MariaDB", "Next.js", "React", "Tailwind CSS"],
    description:
      "Sitio web personal para presentar mi trayectoria profesional y proyectos destacados.",
    buttonText: "Ver sitio",
    secondaryLink: "https://github.com/sergiomb04/imsergioh-me-monorepo",
    secondaryText: "Repositorio",
    inProgress: false,
  },
  {
    id: "blog",
    category: "frameworks",
    redirect:
      "https://blog.imsergioh.me/Herramienta-Blog-Gratuita/Introducci%C3%B3n-a-Articles-Web",
    backgroundImgUrl: "/img/example/blog.png",
    title: "Blog & Visualizador de Artículos",
    subtitle: "Documentación técnica en Markdown",
    tags: ["Markdown", "Frontend", "TypeScript", "JavaScript", "Next.js", "React", "Tailwind CSS"],
    description:
      "Herramienta ligera para alojar, estructurar y leer documentación y artículos técnicos en Markdown con una interfaz limpia.",
    buttonText: "Leer artículos",
    secondaryLink: "https://github.com/sergiomb04/Articles-Web",
    secondaryText: "Repositorio",
    inProgress: false,
  },
  {
    id: "chat",
    category: "apps",
    redirect: "/projects/interactive-chat",
    backgroundImgUrl: "/img/example/chat.png",
    title: "Chat Interactivo en Tiempo Real",
    subtitle: "Mensajería instantánea global",
    tags: ["Next.js", "Java", "WebSockets", "Tiempo real",],
    description:
      "Sala de chat global en tiempo real donde cualquier visitante puede conectarse y conversar al instante sin registros previos.",
    buttonText: "Abrir chat",
    inProgress: false,
  },
  {
    id: "counter",
    category: "apps",
    redirect: "/projects/counter",
    backgroundImgUrl: "/img/example/counter.png",
    title: "Contador Infinito",
    subtitle: "Micro-herramienta interactiva",
    tags: ["Next.js", "React", "Tailwind CSS", "JavaScript", "Reactividad de estado"],
    description:
      "Contador interactivo con selector de incremento y soporte de teclado para probar reactividad de estado de forma directa.",
    buttonText: "Abrir contador",
    inProgress: false,
  },
];

export default function SubprojectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "Todos", count: PROJECTS_DATA.length },
    {
      id: "apps",
      label: "Web Apps & Demos",
      count: PROJECTS_DATA.filter((p) => p.category === "apps").length,
    },
    {
      id: "frameworks",
      label: "Frameworks & Herramientas",
      count: PROJECTS_DATA.filter((p) => p.category === "frameworks").length,
    },
  ];

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="flex flex-col gap-10">
      <GlobalHeroComponent
        variant="projects"
        gradient="projects"
        eyebrow="Proyectos & Laboratorio"
        title="Proyectos activos"
        subtitle="Colección de frameworks, aplicaciones web en tiempo real y experimentos interactivos listos para probar."
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-24 sm:px-6 lg:px-8">
        {/* Category Filters */}
        <ArticleAnimation>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "border border-zinc-700 bg-zinc-800/80 text-white"
                        : "border border-transparent text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`font-mono text-xs ${
                        isActive ? "text-zinc-300" : "text-zinc-500"
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-xs sm:text-sm text-zinc-400">
              {filteredProjects.length} de {PROJECTS_DATA.length} proyectos
            </span>
          </div>
        </ArticleAnimation>

        {/* Project Cards */}
        <div className="flex flex-col gap-6">
          {filteredProjects.map((project) => (
            <SubprojectArticle
              key={project.id}
              redirect={project.redirect}
              backgroundImgUrl={project.backgroundImgUrl}
              title={project.title}
              subtitle={project.subtitle}
              tags={project.tags}
              description={project.description}
              buttonText={project.buttonText}
              secondaryLink={project.secondaryLink}
              secondaryText={project.secondaryText}
              inProgress={project.inProgress}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
