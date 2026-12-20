"use client";

import { useState } from "react";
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
import { Blocks, ExternalLink, Network, Radio, Server, X } from "lucide-react";

const PRIMARY_STACK = [
  {
    name: "Java",
    category: "Backend",
    icon: FaJava,
    url: "https://www.java.com",
    description:
      "Lenguaje orientado a objetos enfocado en alto rendimiento, concurrencia y sistemas backend.",
  },
  {
    name: "Spring Boot",
    category: "Backend",
    icon: SiSpringboot,
    url: "https://spring.io/projects/spring-boot",
    description:
      "Framework de Java para construir APIs REST, microservicios y servidores robustos.",
  },
  {
    name: "Next.js",
    category: "Frontend",
    icon: SiNextdotjs,
    url: "https://nextjs.org",
    description:
      "Framework fullstack de React con renderizado en servidor, enrutado y optimización web.",
  },
  {
    name: "React",
    category: "Frontend",
    icon: SiReact,
    url: "https://react.dev",
    description:
      "Librería de JavaScript para construir interfaces reactivas basadas en componentes.",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: SiTailwindcss,
    url: "https://tailwindcss.com",
    description:
      "Framework CSS utility-first para diseñar interfaces rápidas y consistentes.",
  },
  {
    name: "WebSockets",
    category: "Tiempo real",
    icon: Radio,
    url: "https://developer.mozilla.org/es/docs/Web/API/WebSockets_API",
    description:
      "Protocolo bidireccional persistente para sincronización y mensajería en tiempo real.",
  },
  {
    name: "MongoDB",
    category: "Base de datos",
    icon: SiMongodb,
    url: "https://www.mongodb.com",
    description:
      "Base de datos NoSQL orientada a documentos JSON con alta flexibilidad de esquema.",
  },
  {
    name: "Redis",
    category: "Caché & Datos",
    icon: SiRedis,
    url: "https://redis.io",
    description:
      "Almacén en memoria ultrarrápido para caché, sesiones, colas y mensajería pub/sub.",
  },
  {
    name: "MariaDB",
    category: "Base de datos",
    icon: SiMariadb,
    url: "https://mariadb.org",
    description:
      "Motor de bases de datos relacional open-source compatible con MySQL.",
  },
  {
    name: "JSON / REST",
    category: "APIs",
    icon: SiJson,
    url: "https://www.json.org",
    description:
      "Formato estándar de intercambio de datos y arquitectura para comunicación entre servicios.",
  },
];

const ECOSYSTEM_STACK = [
  {
    name: "Paper / Spigot",
    category: "Minecraft",
    icon: SiSpigotmc,
    url: "https://papermc.io",
    description:
      "Motores de servidores Minecraft optimizados con API para desarrollar plugins en Java.",
  },
  {
    name: "Velocity & BungeeCord",
    category: "Minecraft",
    icon: Network,
    url: "https://papermc.io/software/velocity",
    description:
      "Proxies de red para conectar y escalar múltiples servidores de Minecraft bajo una misma red.",
  },
  {
    name: "ProtocolLib",
    category: "Minecraft",
    icon: Blocks,
    url: "https://github.com/dmulloy2/ProtocolLib",
    description:
      "Librería de Minecraft para interceptar, leer y modificar paquetes de red a bajo nivel.",
  },
  {
    name: "Node.js",
    category: "Backend",
    icon: SiNodedotjs,
    url: "https://nodejs.org",
    description:
      "Entorno de ejecución de JavaScript en servidor basado en el motor V8.",
  },
  {
    name: "Express",
    category: "Backend",
    icon: SiExpress,
    url: "https://expressjs.com",
    description:
      "Framework web minimalista de Node.js para levantar APIs y servidores HTTP.",
  },
  {
    name: "TypeScript",
    category: "Lenguaje",
    icon: SiTypescript,
    url: "https://www.typescriptlang.org",
    description:
      "Superset tipado de JavaScript que mejora la mantenibilidad y previene errores.",
  },
  {
    name: "JavaScript",
    category: "Lenguaje",
    icon: SiJavascript,
    url: "https://developer.mozilla.org/es/docs/Web/JavaScript",
    description:
      "Lenguaje estándar de la web para lógica interactiva en cliente y servidor.",
  },
  {
    name: "Python",
    category: "Lenguaje",
    icon: SiPython,
    url: "https://www.python.org",
    description:
      "Lenguaje multipropósito ideal para automatización, scripting y desarrollo backend.",
  },
  {
    name: "Rust",
    category: "Lenguaje",
    icon: SiRust,
    url: "https://www.rust-lang.org",
    description:
      "Lenguaje de sistemas centrado en seguridad de memoria y máximo rendimiento.",
  },
  {
    name: "Markdown",
    category: "Documentación",
    icon: SiMarkdown,
    url: "https://www.markdownguide.org",
    description:
      "Lenguaje de marcado ligero para documentación técnica, artículos y notas.",
  },
  {
    name: "PostgreSQL",
    category: "Base de datos",
    icon: SiPostgresql,
    url: "https://www.postgresql.org",
    description:
      "Base de datos relacional open-source avanzada para integridad y consultas complejas.",
  },
  {
    name: "MySQL",
    category: "Base de datos",
    icon: SiMysql,
    url: "https://www.mysql.com",
    description:
      "Sistema de gestión de bases de datos relacional SQL muy extendido en producción.",
  },
  {
    name: "SQLite",
    category: "Base de datos",
    icon: SiSqlite,
    url: "https://www.sqlite.org",
    description:
      "Motor SQL ligero y embebido almacenado en un único archivo local sin servidor.",
  },
  {
    name: "Linux",
    category: "Infraestructura",
    icon: SiLinux,
    url: "https://www.kernel.org",
    description:
      "Sistema operativo base para administración de servidores, despliegues y terminal.",
  },
  {
    name: "Docker",
    category: "Infraestructura",
    icon: SiDocker,
    url: "https://www.docker.com",
    description:
      "Plataforma de contenedores para empaquetar, aislar y desplegar servicios de forma reproducible.",
  },
  {
    name: "Nginx",
    category: "Infraestructura",
    icon: SiNginx,
    url: "https://nginx.org",
    description:
      "Servidor web y proxy inverso de alto rendimiento para enrutado, balanceo y SSL.",
  },
  {
    name: "Cloudflare",
    category: "Infraestructura",
    icon: SiCloudflare,
    url: "https://www.cloudflare.com",
    description:
      "Plataforma de DNS, CDN, protección DDoS y túneles seguros para servicios web.",
  },
  {
    name: "Vercel",
    category: "Infraestructura",
    icon: SiVercel,
    url: "https://vercel.com",
    description:
      "Plataforma cloud para desplegar proyectos Next.js y frontend con integración continua.",
  },
  {
    name: "VPS",
    category: "Infraestructura",
    icon: Server,
    url: "https://es.wikipedia.org/wiki/Servidor_privado_virtual",
    description:
      "Servidores privados virtuales dedicados a alojar backends, bases de datos y apps.",
  },
  {
    name: "Pterodactyl",
    category: "Infraestructura",
    icon: SiPterodactyl,
    url: "https://pterodactyl.io",
    description:
      "Panel open-source basado en Docker para gestionar servidores de juegos y servicios.",
  },
  {
    name: "Gradle",
    category: "Herramientas",
    icon: SiGradle,
    url: "https://gradle.org",
    description:
      "Sistema moderno de build y gestión de dependencias para proyectos Java y JVM.",
  },
  {
    name: "Maven",
    category: "Herramientas",
    icon: SiApachemaven,
    url: "https://maven.apache.org",
    description:
      "Herramienta estándar de gestión de dependencias y compilación en el ecosistema Java.",
  },
  {
    name: "Git & GitHub",
    category: "Herramientas",
    icon: SiGithub,
    url: "https://github.com",
    description:
      "Control de versiones distribuido y plataforma para repositorios, ramas y despliegues.",
  },
  {
    name: "Postman",
    category: "Herramientas",
    icon: SiPostman,
    url: "https://www.postman.com",
    description:
      "Cliente para probar, depurar y documentar endpoints HTTP y APIs REST.",
  },
];

function TechIconTile({ item, isPrimary, isSelected, onHover, onLeave, onSelect }) {
  const Icon = item.icon;

  return (
    <div className="group/tech relative">
      <button
        type="button"
        onMouseEnter={() => onHover(item)}
        onMouseLeave={onLeave}
        onFocus={() => onHover(item)}
        onBlur={onLeave}
        onClick={() => onSelect(item)}
        aria-label={item.name}
        aria-pressed={isSelected}
        className={`flex items-center justify-center rounded-lg border transition-colors duration-150 focus:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400 ${
          isPrimary ? "h-11 w-11" : "h-10 w-10"
        } ${
          isSelected
            ? "border-white/70 bg-zinc-800 text-white"
            : isPrimary
              ? "border-zinc-700/80 bg-zinc-800/60 text-zinc-200 hover:border-zinc-500 hover:bg-zinc-800 hover:text-white"
              : "border-zinc-800/90 bg-zinc-950/60 text-zinc-400 hover:border-zinc-600 hover:bg-zinc-900 hover:text-white"
        }`}
      >
        <Icon className={isPrimary ? "h-5 w-5" : "h-[18px] w-[18px]"} />
      </button>

      {/* Hover Tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover/tech:opacity-100 group-focus-visible/tech:opacity-100"
      >
        {item.name}
      </span>
    </div>
  );
}

export default function TechStackSection({
  title = "Stack & Tecnologías",
  subtitle = "Pasa el cursor o haz clic en cualquier icono para ver qué es y abrir su web oficial.",
}) {
  const [selectedTech, setSelectedTech] = useState(null);
  const [hoveredTech, setHoveredTech] = useState(null);

  const activeTech = selectedTech || hoveredTech;
  const ActiveIcon = activeTech?.icon;

  const handleSelect = (item) => {
    setSelectedTech((prev) => (prev?.name === item.name ? null : item));
  };

  return (
    <ArticleAnimation>
      <section className="flex flex-col gap-5">
        <div className="flex flex-col gap-1 border-b border-zinc-800/80 pb-3.5 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-montserrat text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">{subtitle}</p>
        </div>

        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/25 p-5 sm:p-6">
          <div className="flex flex-col gap-4">
            {/* Primary Stack Row */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4">
              <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-wider text-zinc-400">
                Principal
              </span>
              <div className="flex flex-wrap gap-2">
                {PRIMARY_STACK.map((item) => (
                  <TechIconTile
                    key={item.name}
                    item={item}
                    isPrimary
                    isSelected={selectedTech?.name === item.name}
                    onHover={setHoveredTech}
                    onLeave={() => setHoveredTech(null)}
                    onSelect={handleSelect}
                  />
                ))}
              </div>
            </div>

            {/* Ecosystem Stack Row */}
            <div className="flex flex-col gap-2.5 border-t border-zinc-800/60 pt-4 sm:flex-row sm:items-start sm:gap-4">
              <span className="w-24 shrink-0 pt-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
                Ecosistema
              </span>
              <div className="flex flex-wrap gap-2">
                {ECOSYSTEM_STACK.map((item) => (
                  <TechIconTile
                    key={item.name}
                    item={item}
                    isPrimary={false}
                    isSelected={selectedTech?.name === item.name}
                    onHover={setHoveredTech}
                    onLeave={() => setHoveredTech(null)}
                    onSelect={handleSelect}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Details Bar (fixed min-height prevents layout jumps on hover) */}
          <div className="mt-5 flex min-h-[3.5rem] flex-col justify-center border-t border-zinc-800/70 pt-4">
            {activeTech ? (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3 min-w-0">
                  {ActiveIcon && (
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-200">
                      <ActiveIcon className="h-4 w-4" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-montserrat text-sm sm:text-base font-bold text-white">
                        {activeTech.name}
                      </span>
                      <span className="rounded border border-zinc-800 bg-zinc-900/80 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                        {activeTech.category}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {activeTech.description}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={activeTech.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800/70 px-3 py-1.5 text-xs sm:text-sm font-medium text-white transition-colors hover:border-zinc-500 hover:bg-zinc-800"
                  >
                    <span>Web oficial</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                  </a>

                  {selectedTech && (
                    <button
                      type="button"
                      onClick={() => setSelectedTech(null)}
                      aria-label="Cerrar detalle"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-zinc-500">
                Selecciona cualquier icono para fijar su descripción y abrir su
                web oficial.
              </p>
            )}
          </div>
        </div>
      </section>
    </ArticleAnimation>
  );
}
