import ArticleAnimation from "@/component/animation/ArticleAnimation";
import Image from "next/image";
import PrimaryButton from "@/component/button/PrimaryButton";
import ProjectInProgress from "@/component/button/ProjectInProgress";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Link from "next/link";

export default function ProjectCard({
  backgroundImgUrl,
  bgImgAlt,
  title,
  subtitle,
  tags = [],
  description,
  buttonText,
  redirect,
  secondaryLink,
  secondaryText = "Ver en GitHub",
  className = "",
  inProgress = false,
  compact = false,
}) {
  const isExternal = /^https?:\/\//.test(redirect || "");
  const isSecondaryExternal = /^https?:\/\//.test(secondaryLink || "");
  const isGithubSecondary = secondaryLink && /github\.com/i.test(secondaryLink);

  return (
    <ArticleAnimation className="h-full">
      <article
        className={`group relative flex h-full overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/30 transition-colors duration-200 hover:border-zinc-700/80 hover:bg-zinc-900/50 ${
          compact ? "flex-col" : "flex-col md:flex-row"
        } ${className}`}
      >
        {/* Thumbnail */}
        {backgroundImgUrl && (
          <div
            className={`relative shrink-0 overflow-hidden bg-zinc-950 ${
              compact
                ? "aspect-[16/9] w-full border-b border-zinc-800/70"
                : "aspect-[16/10] w-full border-b border-zinc-800/70 md:aspect-auto md:w-72 lg:w-80 md:border-b-0 md:border-r"
            }`}
          >
            <Image
              src={backgroundImgUrl}
              alt={bgImgAlt || title || "Vista previa del proyecto"}
              fill
              sizes={
                compact
                  ? "(max-width: 768px) 100vw, 50vw"
                  : "(max-width: 768px) 100vw, 340px"
              }
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              priority={false}
            />
          </div>
        )}

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div className="space-y-3">
            <div className="space-y-1">
              <h3 className="font-montserrat text-xl sm:text-2xl font-bold tracking-tight text-white">
                {title}
              </h3>
              {subtitle && (
                <p className="text-sm font-medium text-zinc-400">{subtitle}</p>
              )}
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
              {description}
            </p>

            {tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center rounded-md border border-zinc-800/80 bg-zinc-900/60 px-2.5 py-1 font-mono text-xs text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-800/60 pt-5">
            {inProgress ? (
              <ProjectInProgress />
            ) : (
              <>
                {redirect && (
                  <PrimaryButton href={redirect} className="px-4 py-2 text-sm">
                    <span>
                      {buttonText
                        ? buttonText
                        : isExternal
                          ? "Abrir enlace"
                          : "Abrir proyecto"}
                    </span>
                    {isExternal ? (
                      <ExternalLink className="h-4 w-4 opacity-75" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4 opacity-75" />
                    )}
                  </PrimaryButton>
                )}

                {secondaryLink && (
                  <Link
                    href={secondaryLink}
                    target={isSecondaryExternal ? "_blank" : undefined}
                    rel={isSecondaryExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-transparent px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800/50 hover:text-white"
                  >
                    {isGithubSecondary && <FaGithub className="h-4 w-4" />}
                    <span>{secondaryText}</span>
                  </Link>
                )}
              </>
            )}
          </div>
        </div>
      </article>
    </ArticleAnimation>
  );
}
