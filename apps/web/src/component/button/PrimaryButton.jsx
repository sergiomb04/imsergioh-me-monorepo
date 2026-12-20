"use client";

import Link from "next/link";

export default function PrimaryButton({
  className = "",
  variant = "primary",
  href,
  children = "Continuar",
  onClick,
}) {
  const variantClasses =
    variant === "secondary"
      ? "border border-zinc-800 bg-zinc-900/50 text-zinc-200 hover:border-zinc-700 hover:bg-zinc-800/70 hover:text-white"
      : "bg-white text-zinc-950 hover:bg-zinc-200 active:bg-zinc-300";

  const buttonClassName = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-150 ${variantClasses} ${className}`;

  if (href) {
    const isExternal = /^https?:\/\//i.test(href);

    if (isExternal) {
      return (
        <a
          className={buttonClassName}
          href={href}
          onClick={onClick}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }

    return (
      <Link className={buttonClassName} href={href} onClick={onClick} scroll>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={buttonClassName}
      onClick={onClick}
      data-analytics="primary-button"
    >
      {children}
    </button>
  );
}
