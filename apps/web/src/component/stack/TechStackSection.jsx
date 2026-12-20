"use client";

import ArticleAnimation from "@/component/animation/ArticleAnimation";
import { FaJava } from "react-icons/fa6";
import {
  SiSpringboot,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiRust,
  SiMongodb,
  SiRedis,
  SiMariadb,
  SiPostgresql,
  SiMysql,
  SiSqlite,
  SiLinux,
  SiDocker,
  SiNginx,
  SiCloudflare,
  SiVercel,
  SiGradle,
  SiApachemaven,
  SiGithub,
  SiPostman,
  SiMarkdown,
  SiJson,
  SiPterodactyl,
  SiSpigotmc,
} from "react-icons/si";
import { Blocks, Network, Radio, Server } from "lucide-react";

const PRIMARY_STACK = [
  { name: "Java", icon: FaJava },
  { name: "Spring Boot", icon: SiSpringboot },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React", icon: SiReact },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "WebSockets", icon: Radio },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Redis", icon: SiRedis },
  { name: "MariaDB", icon: SiMariadb },
  { name: "JSON / REST", icon: SiJson },
];

const STACK_CATEGORIES = [
  {
    title: "Backend & Minecraft",
    items: [
      { name: "Paper / Spigot", icon: SiSpigotmc },
      { name: "Velocity & BungeeCord", icon: Network },
      { name: "ProtocolLib", icon: Blocks },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "Python", icon: SiPython },
      { name: "Rust", icon: SiRust },
    ],
  },
  {
    title: "Frontend & Lenguajes",
    items: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Markdown", icon: SiMarkdown },
    ],
  },
  {
    title: "Bases de Datos",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "SQLite", icon: SiSqlite },
    ],
  },
  {
    title: "Infraestructura & Herramientas",
    items: [
      { name: "Linux", icon: SiLinux },
      { name: "Docker", icon: SiDocker },
      { name: "Nginx", icon: SiNginx },
      { name: "Cloudflare", icon: SiCloudflare },
      { name: "Vercel", icon: SiVercel },
      { name: "VPS", icon: Server },
      { name: "Pterodactyl", icon: SiPterodactyl },
      { name: "Gradle", icon: SiGradle },
      { name: "Maven", icon: SiApachemaven },
      { name: "Git & GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
    ],
  },
];

export default function TechStackSection({
  title = "Stack & Tecnologías",
  subtitle = "Tecnologías principales de mi día a día y ecosistema con el que trabajo.",
}) {
  return (
    <section className="flex flex-col gap-7">
      <ArticleAnimation>
        <div className="border-b border-zinc-800/80 pb-4">
          <h2 className="font-montserrat text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {title}
          </h2>
          <p className="mt-1 text-sm sm:text-base text-zinc-400">{subtitle}</p>
        </div>
      </ArticleAnimation>

      {/* Primary Stack */}
      <ArticleAnimation>
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/35 p-6">
          <p className="mb-4 font-mono text-xs sm:text-sm uppercase tracking-wider text-zinc-400">
            Stack principal
          </p>
          <div className="flex flex-wrap gap-2.5">
            {PRIMARY_STACK.map(({ name, icon: Icon }) => (
              <span
                key={name}
                className="inline-flex items-center gap-2.5 rounded-lg border border-zinc-700/80 bg-zinc-800/60 px-3.5 py-2 text-sm sm:text-[15px] font-medium text-white transition-colors hover:border-zinc-600 hover:bg-zinc-800"
              >
                <Icon className="h-[18px] w-[18px] shrink-0 text-zinc-200" />
                <span>{name}</span>
              </span>
            ))}
          </div>
        </div>
      </ArticleAnimation>

      {/* Categorized Ecosystem */}
      <ArticleAnimation>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {STACK_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="rounded-xl border border-zinc-800/80 bg-zinc-900/20 p-6 transition-colors hover:border-zinc-700/80"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <h3 className="font-montserrat text-base sm:text-lg font-bold text-white">
                  {category.title}
                </h3>
                <span className="font-mono text-xs text-zinc-500">
                  {category.items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.items.map(({ name, icon: Icon }) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-800/90 bg-zinc-950/60 px-3 py-1.5 text-sm text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-zinc-400" />
                    <span>{name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ArticleAnimation>
    </section>
  );
}
