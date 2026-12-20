"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useDiscordAuth } from "@/context/DiscordAuthContext";
import DiscordAuthButton from "@/component/discord/DiscordAuthButton";

export default function NavbarComponent() {
  const pathname = usePathname();
  const { authenticated, isInGuild } = useDiscordAuth();
  const showDiscordContact = !(authenticated && isInGuild);
  const [openPathname, setOpenPathname] = useState(null);
  const isOpen = openPathname !== null && openPathname === pathname;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpenPathname(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const navLinks = [
    { href: "/", label: "Inicio" },
    { href: "/projects", label: "Proyectos" },
    { href: "/about", label: "Sobre mí" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800/70 bg-[#07090d]/92 font-montserrat">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3.5 group" scroll>
          <Image
            src="/img/better_logo.png"
            alt="SergioHub"
            width={48}
            height={48}
            quality={95}
            className="rounded-lg transition-opacity duration-200 group-hover:opacity-90"
          />
          <span className="font-montserrat text-xl sm:text-2xl font-bold tracking-tight text-white">
            SergioHub
          </span>
        </Link>

        {/* Desktop Links + Contact + Mobile Toggle */}
        <div className="flex items-center gap-4 sm:gap-7">
          <div className="hidden md:flex items-center gap-8 text-[15px]">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition-colors duration-150 ${
                    isActive
                      ? "text-white font-semibold"
                      : "text-zinc-400 hover:text-zinc-100 font-medium"
                  }`}
                  scroll
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <DiscordAuthButton compact />

            {showDiscordContact && (
              <Link
                href="https://discord.gg/B6nxVFaZuq"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-md bg-white px-4 py-2 text-xs sm:text-sm font-bold tracking-wide text-zinc-950 transition-colors hover:bg-zinc-200"
              >
                Contacto
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              setOpenPathname((prev) => (prev === pathname ? null : pathname))
            }
            className="inline-flex items-center justify-center rounded-md p-2 text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white focus:outline-none md:hidden"
            aria-expanded={isOpen}
            aria-label="Abrir o cerrar menú de navegación"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="border-t border-zinc-800/70 bg-[#07090d] px-4 py-3 space-y-1 md:hidden">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpenPathname(null)}
                className={`block rounded-md px-3.5 py-3 text-base transition-colors ${
                  isActive
                    ? "bg-zinc-900 text-white font-semibold"
                    : "text-zinc-300 hover:bg-zinc-900/60 hover:text-white font-medium"
                }`}
                scroll
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
