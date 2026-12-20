"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function NavbarComponent() {
  const pathname = usePathname();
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
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800/70 bg-[#07090d]/90">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group" scroll>
          <Image
            src="/img/better_logo.png"
            alt="SergioHub"
            width={34}
            height={34}
            className="rounded-lg transition-opacity duration-200 group-hover:opacity-90"
          />
          <span className="text-sm font-semibold tracking-tight text-white">
            SergioHub
          </span>
        </Link>

        {/* Desktop Links + Contact + Mobile Toggle */}
        <div className="flex items-center gap-3 sm:gap-6">
          <div className="hidden md:flex items-center gap-7 text-sm">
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
                      ? "text-white font-medium"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                  scroll
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <Link
            href="https://discord.gg/B6nxVFaZuq"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-md bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            Contacto
          </Link>

          <button
            type="button"
            onClick={() =>
              setOpenPathname((prev) => (prev === pathname ? null : pathname))
            }
            className="inline-flex items-center justify-center rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-white focus:outline-none md:hidden"
            aria-expanded={isOpen}
            aria-label="Abrir o cerrar menú de navegación"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
                className={`block rounded-md px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? "bg-zinc-900 text-white font-medium"
                    : "text-zinc-400 hover:bg-zinc-900/60 hover:text-white"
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
