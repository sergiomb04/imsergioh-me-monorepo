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
        className={`flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12 ${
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
              quality={95}
              sizes="(max-width: 640px) 100vw, 1920px"
            />
          </div>
        </div>

        {/* Editorial Copy */}
        <div className="w-full md:w-7/12 space-y-3.5">
          {badge && (
            <p className="font-mono text-xs sm:text-sm uppercase tracking-wider text-zinc-400">
              {badge}
            </p>
          )}

          <div className="space-y-1.5">
            <h2 className="font-montserrat text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {title}
            </h2>
            {subtitle && (
              <p className="text-base font-medium text-zinc-300">{subtitle}</p>
            )}
          </div>

          <p className="text-base sm:text-[17px] leading-relaxed text-zinc-300">
            {description}
          </p>

          {highlights.length > 0 && (
            <ul className="space-y-2 pt-2">
              {highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-zinc-300"
                >
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-500" />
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
