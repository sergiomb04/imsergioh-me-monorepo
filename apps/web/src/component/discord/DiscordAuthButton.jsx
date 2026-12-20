"use client";

import { useEffect, useRef, useState } from "react";
import { useDiscordAuth } from "@/context/DiscordAuthContext";
import { FaDiscord } from "react-icons/fa6";
import { LogOut, ChevronDown } from "lucide-react";

export default function DiscordAuthButton({ compact = false, nextPath }) {
  const { user, authenticated, loading, login, logout } = useDiscordAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  if (loading) {
    return (
      <div
        aria-hidden="true"
        className="h-9 w-24 rounded-md border border-zinc-800/70 bg-zinc-900/40 animate-pulse"
      />
    );
  }

  if (!authenticated || !user) {
    return (
      <button
        type="button"
        onClick={() => login(nextPath)}
        className="inline-flex items-center gap-2 rounded-md border border-zinc-800/90 bg-zinc-900/60 px-3 py-2 text-xs sm:text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800/80 hover:text-white cursor-pointer"
        title="Iniciar sesión con Discord"
      >
        <FaDiscord className="h-4 w-4 text-[#5865F2] shrink-0" />
        <span className={compact ? "hidden sm:inline" : "inline"}>
          {compact ? "Entrar" : "Iniciar sesión con Discord"}
        </span>
      </button>
    );
  }

  const displayName = user.global_name || user.username;

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      setMenuOpen(false);
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-md border border-zinc-800/90 bg-zinc-900/60 px-2.5 py-1.5 text-xs sm:text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-700 hover:bg-zinc-800/80 cursor-pointer"
        aria-expanded={menuOpen}
        aria-haspopup="menu"
      >
        {user.avatar ? (
          <img
            src={user.avatar}
            alt={displayName}
            width={24}
            height={24}
            referrerPolicy="no-referrer"
            className="h-6 w-6 rounded-full object-cover border border-zinc-700/80 shrink-0"
          />
        ) : (
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#5865F2]/20 text-[#5865F2] shrink-0">
            <FaDiscord className="h-3.5 w-3.5" />
          </span>
        )}
        <span className="max-w-[100px] sm:max-w-[130px] truncate">
          {user.username}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-zinc-400 transition-transform ${
            menuOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {menuOpen && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-52 rounded-lg border border-zinc-800 bg-[#0b0e14]/98 p-1.5 shadow-xl backdrop-blur-md z-50"
        >
          <div className="px-2.5 py-2 border-b border-zinc-800/80">
            <p className="text-xs font-semibold text-white truncate">
              {displayName}
            </p>
            <p className="text-[11px] text-zinc-400 truncate">
              @{user.username}
            </p>
          </div>
          <button
            type="button"
            role="menuitem"
            disabled={loggingOut}
            onClick={handleLogout}
            className="mt-1 flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-xs font-medium text-rose-300 transition-colors hover:bg-rose-500/15 hover:text-rose-200 disabled:opacity-50 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{loggingOut ? "Cerrando sesión..." : "Cerrar sesión"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
