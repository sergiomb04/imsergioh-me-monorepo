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
import { ArrowUpRight, Blocks, Network, Radio, Server } from "lucide-react";

const PRIMARY_STACK = [
  {
    name: "Java",
    category: "Backend",
    icon: FaJava,
    url: "https://www.java.com",
    domain: "java.com",
    description:
      "Lenguaje orientado a objetos enfocado en alto rendimiento, concurrencia y backend.",
  },
  {
    name: "Spring Boot",
    category: "Backend",
    icon: SiSpringboot,
    url: "https://spring.io/projects/spring-boot",
    domain: "spring.io",
    description:
      "Framework de Java para construir APIs REST, microservicios y servidores robustos.",
  },
  {
    name: "Next.js",
    category: "Frontend",
    icon: SiNextdotjs,
    url: "https://nextjs.org",
    domain: "nextjs.org",
    description:
      "Framework fullstack de React con renderizado en servidor y optimización web.",
  },
  {
    name: "React",
    category: "Frontend",
    icon: SiReact,
    url: "https://react.dev",
    domain: "react.dev",
    description:
      "Librería de JavaScript para construir interfaces reactivas basadas en componentes.",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: SiTailwindcss,
    url: "https://tailwindcss.com",
    domain: "tailwindcss.com",
    description:
      "Framework CSS utility-first para diseñar interfaces limpias y consistentes.",
  },
  {
    name: "WebSockets",
    category: "Tiempo real",
    icon: Radio,
    url: "https://developer.mozilla.org/es/docs/Web/API/WebSockets_API",
    domain: "developer.mozilla.org",
    description:
      "Protocolo bidireccional persistente para sincronización y mensajería en tiempo real.",
  },
  {
    name: "MongoDB",
    category: "Base de datos",
    icon: SiMongodb,
    url: "https://www.mongodb.com",
    domain: "mongodb.com",
    description:
      "Base de datos NoSQL orientada a documentos JSON con alta flexibilidad.",
  },
  {
    name: "Redis",
    category: "Caché & Datos",
    icon: SiRedis,
    url: "https://redis.io",
    domain: "redis.io",
    description:
      "Almacén en memoria ultrarrápido para caché, sesiones, colas y pub/sub.",
  },
  {
    name: "MariaDB",
    category: "Base de datos",
    icon: SiMariadb,
    url: "https://mariadb.org",
    domain: "mariadb.org",
    description:
      "Motor de bases de datos relacional open-source compatible con MySQL.",
  },
  {
    name: "JSON / REST",
    category: "APIs",
    icon: SiJson,
    url: "https://www.json.org",
    domain: "json.org",
    description:
      "Formato estándar de intercambio de datos y arquitectura para servicios web.",
  },
];

const ECOSYSTEM_STACK = [
  {
    name: "Paper / Spigot",
    category: "Minecraft",
    icon: SiSpigotmc,
    url: "https://papermc.io",
    domain: "papermc.io",
    description:
      "Motores de servidores Minecraft optimizados con API para plugins en Java.",
  },
  {
    name: "Velocity & BungeeCord",
    category: "Minecraft",
    icon: Network,
    url: "https://papermc.io/software/velocity",
    domain: "papermc.io",
    description:
      "Proxies de red para conectar y escalar múltiples servidores de Minecraft.",
  },
  {
    name: "ProtocolLib",
    category: "Minecraft",
    icon: Blocks,
    url: "https://github.com/dmulloy2/ProtocolLib",
    domain: "github.com",
    description:
      "Librería de Minecraft para leer y modificar paquetes de red a bajo nivel.",
  },
  {
    name: "Node.js",
    category: "Backend",
    icon: SiNodedotjs,
    url: "https://nodejs.org",
    domain: "nodejs.org",
    description:
      "Entorno de ejecución de JavaScript en servidor basado en el motor V8.",
  },
  {
    name: "Express",
    category: "Backend",
    icon: SiExpress,
    url: "https://expressjs.com",
    domain: "expressjs.com",
    description:
      "Framework web minimalista de Node.js para levantar APIs y servidores HTTP.",
  },
  {
    name: "TypeScript",
    category: "Lenguaje",
    icon: SiTypescript,
    url: "https://www.typescriptlang.org",
    domain: "typescriptlang.org",
    description:
      "Superset tipado de JavaScript que mejora mantenibilidad y previene errores.",
  },
  {
    name: "JavaScript",
    category: "Lenguaje",
    icon: SiJavascript,
    url: "https://developer.mozilla.org/es/docs/Web/JavaScript",
    domain: "developer.mozilla.org",
    description:
      "Lenguaje estándar de la web para lógica interactiva en cliente y servidor.",
  },
  {
    name: "Python",
    category: "Lenguaje",
    icon: SiPython,
    url: "https://www.python.org",
    domain: "python.org",
    description:
      "Lenguaje multipropósito ideal para automatización, scripting y backend.",
  },
  {
    name: "Rust",
    category: "Lenguaje",
    icon: SiRust,
    url: "https://www.rust-lang.org",
    domain: "rust-lang.org",
    description:
      "Lenguaje de sistemas centrado en seguridad de memoria y máximo rendimiento.",
  },
  {
    name: "Markdown",
    category: "Documentación",
    icon: SiMarkdown,
    url: "https://www.markdownguide.org",
    domain: "markdownguide.org",
    description:
      "Lenguaje de marcado ligero para documentación técnica, artículos y notas.",
  },
  {
    name: "PostgreSQL",
    category: "Base de datos",
    icon: SiPostgresql,
    url: "https://www.postgresql.org",
    domain: "postgresql.org",
    description:
      "Base de datos relacional open-source avanzada para consultas complejas.",
  },
  {
    name: "MySQL",
    category: "Base de datos",
    icon: SiMysql,
    url: "https://www.mysql.com",
    domain: "mysql.com",
    description:
      "Sistema de gestión de bases de datos relacional SQL muy extendido.",
  },
  {
    name: "SQLite",
    category: "Base de datos",
    icon: SiSqlite,
    url: "https://www.sqlite.org",
    domain: "sqlite.org",
    description:
      "Motor SQL ligero y embebido almacenado en un único archivo local.",
  },
  {
    name: "Linux",
    category: "Infraestructura",
    icon: SiLinux,
    url: "https://www.kernel.org",
    domain: "kernel.org",
    description:
      "Sistema operativo base para servidores, despliegues y administración CLI.",
  },
  {
    name: "Docker",
    category: "Infraestructura",
    icon: SiDocker,
    url: "https://www.docker.com",
    domain: "docker.com",
    description:
      "Plataforma de contenedores para empaquetar y desplegar servicios aislados.",
  },
  {
    name: "Nginx",
    category: "Infraestructura",
    icon: SiNginx,
    url: "https://nginx.org",
    domain: "nginx.org",
    description:
      "Servidor web y proxy inverso de alto rendimiento para enrutado y SSL.",
  },
  {
    name: "Cloudflare",
    category: "Infraestructura",
    icon: SiCloudflare,
    url: "https://www.cloudflare.com",
    domain: "cloudflare.com",
    description:
      "Plataforma de DNS, CDN, protección DDoS y túneles seguros para servicios web.",
  },
  {
    name: "Vercel",
    category: "Infraestructura",
    icon: SiVercel,
    url: "https://vercel.com",
    domain: "vercel.com",
    description:
      "Plataforma cloud para desplegar proyectos Next.js con CI automático.",
  },
  {
    name: "VPS",
    category: "Infraestructura",
    icon: Server,
    url: "https://es.wikipedia.org/wiki/Servidor_privado_virtual",
    domain: "wikipedia.org",
    description:
      "Servidores privados virtuales para alojar backends, bases de datos y apps.",
  },
  {
    name: "Pterodactyl",
    category: "Infraestructura",
    icon: SiPterodactyl,
    url: "https://pterodactyl.io",
    domain: "pterodactyl.io",
    description:
      "Panel open-source basado en Docker para gestionar servidores de juegos.",
  },
  {
    name: "Gradle",
    category: "Herramientas",
    icon: SiGradle,
    url: "https://gradle.org",
    domain: "gradle.org",
    description:
      "Sistema moderno de compilación y dependencias para proyectos Java y JVM.",
  },
  {
    name: "Maven",
    category: "Herramientas",
    icon: SiApachemaven,
    url: "https://maven.apache.org",
    domain: "maven.apache.org",
    description:
      "Herramienta estándar de gestión de dependencias y build en Java.",
  },
  {
    name: "Git & GitHub",
    category: "Herramientas",
    icon: SiGithub,
    url: "https://github.com",
    domain: "github.com",
    description:
      "Control de versiones distribuido y plataforma para repositorios y ramas.",
  },
  {
    name: "Postman",
    category: "Herramientas",
    icon: SiPostman,
    url: "https://www.postman.com",
    domain: "postman.com",
    description:
      "Cliente para probar, depurar y documentar endpoints HTTP y APIs REST.",
  },
];

function TechIconLink({ item, isPrimary }) {
  const Icon = item.icon;

  return (
    <div className="group/tech relative">
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${item.name} — ${item.description}`}
        className={`relative flex items-center justify-center rounded-lg border transition-colors duration-150 focus:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400 ${
          isPrimary
            ? "h-11 w-11 border-zinc-700/80 bg-zinc-800/60 text-zinc-200 hover:border-zinc-400 hover:bg-zinc-800 hover:text-white"
            : "h-10 w-10 border-zinc-800/90 bg-zinc-950/60 text-zinc-400 hover:border-zinc-500 hover:bg-zinc-900 hover:text-white"
        }`}
      >
        <Icon className={isPrimary ? "h-5 w-5" : "h-[18px] w-[18px]"} />
        <ArrowUpRight
          aria-hidden="true"
          className="absolute right-0.5 top-0.5 h-2.5 w-2.5 text-zinc-300 opacity-0 transition-opacity duration-150 group-hover/tech:text-white group-hover/tech:opacity-100 group-focus-within/tech:opacity-100"
        />
      </a>

      {/* Rich Hover Tooltip (Name + Description + Link Domain) */}
      <div
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2.5 w-60 sm:w-64 -translate-x-1/2 rounded-lg border border-zinc-700/90 bg-zinc-950/98 p-3 text-left opacity-0 shadow-2xl transition-opacity duration-150 group-hover/tech:opacity-100 group-focus-within/tech:opacity-100"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-montserrat text-sm font-bold text-white">
            {item.name}
          </span>
          <span className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
            {item.category}
          </span>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
          {item.description}
        </p>

        <div className="mt-2 flex items-center gap-1 font-mono text-[11px] text-zinc-400">
          <span className="truncate underline decoration-zinc-600 underline-offset-2">
            {item.domain}
          </span>
          <ArrowUpRight className="h-3 w-3 shrink-0" />
        </div>
      </div>
    </div>
  );
}

export default function TechStackSection({ title = "Stack & Tecnologías" }) {
  return (
    <ArticleAnimation>
      <section className="flex flex-col gap-5">
        <div className="border-b border-zinc-800/80 pb-3.5">
          <h2 className="font-montserrat text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {title}
          </h2>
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
                  <TechIconLink key={item.name} item={item} isPrimary />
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
                  <TechIconLink key={item.name} item={item} isPrimary={false} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </ArticleAnimation>
  );
}
