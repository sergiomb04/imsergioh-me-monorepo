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
                : "aspect-[16/10] w-full border-b border-zinc-800/70 md:aspect-auto md:w-64 lg:w-72 md:border-b-0 md:border-r"
            }`}
          >
            <Image
              src={backgroundImgUrl}
              alt={bgImgAlt || title || "Vista previa del proyecto"}
              fill
              sizes={
                compact
                  ? "(max-width: 768px) 100vw, 50vw"
                  : "(max-width: 768px) 100vw, 320px"
              }
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              priority={false}
            />
          </div>
        )}

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div className="space-y-2.5">
            <div className="space-y-1">
              <h3 className="text-lg font-semibold tracking-tight text-white">
                {title}
              </h3>
              {subtitle && (
                <p className="font-mono text-xs text-zinc-500">{subtitle}</p>
              )}
            </div>

            <p className="text-sm leading-relaxed text-zinc-400">
              {description}
            </p>

            {tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center rounded-md border border-zinc-800/80 bg-zinc-900/60 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-zinc-800/60 pt-4">
            {inProgress ? (
              <ProjectInProgress />
            ) : (
              <>
                {redirect && (
                  <PrimaryButton href={redirect} className="px-3.5 py-1.5 text-xs">
                    <span>
                      {buttonText
                        ? buttonText
                        : isExternal
                          ? "Abrir enlace"
                          : "Abrir proyecto"}
                    </span>
                    {isExternal ? (
                      <ExternalLink className="h-3.5 w-3.5 opacity-75" />
                    ) : (
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                    )}
                  </PrimaryButton>
                )}

                {secondaryLink && (
                  <Link
                    href={secondaryLink}
                    target={isSecondaryExternal ? "_blank" : undefined}
                    rel={isSecondaryExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-transparent px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:border-zinc-700 hover:bg-zinc-800/50 hover:text-zinc-200"
                  >
                    {isGithubSecondary && <FaGithub className="h-3.5 w-3.5" />}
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
