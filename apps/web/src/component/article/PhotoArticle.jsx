import Image from "next/image";
import ArticleAnimation from "@/component/animation/ArticleAnimation";

export default function PhotoArticle({
  className = "",
  title,
  subtitle,
  badge,
  highlights = [],
  description,
  imgSrc = "/img/mc1.png",
  imgAlt = "Fotografía",
  imgToRight = false,
  children,
}) {
  return (
    <ArticleAnimation>
      <section
        className={`flex flex-col items-start gap-7 md:flex-row md:items-center md:gap-10 ${
          imgToRight ? "md:flex-row-reverse" : ""
        } ${className}`}
      >
        {/* Image */}
        <div className="w-full md:w-5/12 shrink-0">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/40">
            <Image
              className="object-cover"
              src={imgSrc}
              alt={imgAlt}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>

        {/* Editorial Copy */}
        <div className="w-full md:w-7/12 space-y-3">
          {badge && (
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              {badge}
            </p>
          )}

          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
              {title}
            </h2>
            {subtitle && <p className="text-sm text-zinc-400">{subtitle}</p>}
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-zinc-400">
            {description}
          </p>

          {highlights.length > 0 && (
            <ul className="space-y-1.5 pt-2">
              {highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-zinc-400"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {children && <div className="pt-2">{children}</div>}
        </div>
      </section>
    </ArticleAnimation>
  );
}
