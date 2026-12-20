"use client";

import { useAvailability } from "@/context/AvailabilityContext";

export default function AvailabilityBadge({
  className = "",
  showText = true,
  size = "sm",
}) {
  const { available, loading } = useAvailability();
  const isLoading = loading || available === null;
  const isAvailable = Boolean(available);

  const sizeClasses =
    {
      xs: "px-2 py-0.5 text-[10px] gap-1.5",
      sm: "px-2.5 py-0.5 text-[11px] gap-1.5",
      md: "px-3 py-1 text-xs gap-2",
    }[size] || "px-2.5 py-0.5 text-[11px] gap-1.5";

  const dotSizes =
    {
      xs: "h-1.5 w-1.5",
      sm: "h-1.5 w-1.5",
      md: "h-2 w-2",
    }[size] || "h-1.5 w-1.5";

  if (isLoading) {
    return (
      <span
        className={`inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/50 select-none ${sizeClasses} ${className}`}
        aria-hidden="true"
        title="Cargando estado de disponibilidad..."
      >
        <span className={`rounded-full bg-zinc-700 shrink-0 ${dotSizes}`} />
        {showText && <span className="h-2.5 w-14 rounded-sm bg-zinc-800 shrink-0" />}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/60 font-normal text-zinc-300 select-none ${sizeClasses} ${className}`}
      title={
        isAvailable
          ? "Disponible para nuevos proyectos"
          : "Actualmente ausente"
      }
    >
      <span
        className={`inline-flex rounded-full shrink-0 ${dotSizes} ${
          isAvailable ? "bg-emerald-400" : "bg-amber-400"
        }`}
      />
      {showText && <span>{isAvailable ? "Disponible" : "Ausente"}</span>}
    </span>
  );
}
