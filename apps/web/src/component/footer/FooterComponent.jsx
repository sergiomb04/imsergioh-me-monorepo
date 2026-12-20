"use client";

import Link from "next/link";
import Image from "next/image";
import AvailabilityBadge from "@/component/badge/AvailabilityBadge";
import {
  FaDiscord,
  FaGithub,
  FaInstagram,
  FaTwitch,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

export default function FooterComponent() {
  const discordLink = "https://discord.gg/B6nxVFaZuq";

  const socialLinks = [
    { label: "GitHub", href: "https://github.com/sergiomb04", icon: FaGithub },
    { label: "Discord", href: discordLink, icon: FaDiscord },
    { label: "X", href: "https://x.com/ImSergioh", icon: FaXTwitter },
    {
      label: "Twitch",
      href: "https://www.twitch.tv/imsergioh_",
      icon: FaTwitch,
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@iamsergioh",
      icon: FaYoutube,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/sergioh.007/",
      icon: FaInstagram,
    },
  ];

  const linkSections = [
    {
      title: "Navegación",
      items: [
        { label: "Inicio", href: "/", internal: true },
        { label: "Proyectos", href: "/projects", internal: true },
        { label: "Sobre mí", href: "/about", internal: true },
        { label: "Contacto", href: discordLink, external: true },
      ],
    },
    {
      title: "Proyectos",
      items: [
        {
          label: "LiveState",
          href: "https://github.com/sergiomb04/LiveState",
          external: true,
        },
        {
          label: "Chat interactivo",
          href: "/projects/interactive-chat",
          internal: true,
        },
        { label: "Contador", href: "/projects/counter", internal: true },
        {
          label: "Blog técnico",
          href: "https://blog.imsergioh.me/Herramienta-Blog-Gratuita/Introducci%C3%B3n-a-Articles-Web",
          external: true,
        },
      ],
    },
    {
      title: "Colaboraciones",
      items: [
        {
          label: "ZoneCraft",
          href: "https://www.zonecraft.es/home",
          external: true,
        },
        {
          label: "NauticMC",
          href: "https://web.nauticmc.net/",
          external: true,
        },
        { label: "SmartMC", muted: true },
        { label: "ZeenMC", muted: true },
      ],
    },
  ];

  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full border-t border-zinc-900 bg-[#07090d]/95 text-zinc-400">
      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Brand & Status */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <Image
                src="/img/better_logo.png"
                alt="SergioHub"
                width={28}
                height={28}
                className="rounded-md"
              />
              <span className="text-sm font-semibold tracking-tight text-white">
                SergioHub
              </span>
              <AvailabilityBadge />
            </div>

            <p className="max-w-xs text-xs leading-relaxed text-zinc-500">
              Desarrollo backend en Java, aplicaciones web con Next.js y
              sistemas en tiempo real.
            </p>

            <div className="flex items-center gap-1.5 pt-1">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-800/80 bg-zinc-900/40 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6">
            {linkSections.map((section) => (
              <div key={section.title} className="flex flex-col gap-2">
                <h3 className="text-xs font-medium text-zinc-200">
                  {section.title}
                </h3>
                <ul className="flex flex-col gap-1.5 text-xs">
                  {section.items.map((item) => {
                    if (item.muted) {
                      return (
                        <li key={item.label} className="text-zinc-600">
                          {item.label}
                        </li>
                      );
                    }

                    if (item.internal) {
                      return (
                        <li key={item.label}>
                          <Link
                            href={item.href}
                            className="text-zinc-500 transition-colors hover:text-zinc-200"
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    }

                    return (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-zinc-500 transition-colors hover:text-zinc-200"
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-zinc-900 pt-5 text-xs text-zinc-600">
          <p>© {year} Sergio (ImSergioh)</p>
          <p>Next.js &bull; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
