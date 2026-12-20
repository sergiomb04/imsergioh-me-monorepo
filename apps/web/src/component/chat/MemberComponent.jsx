"use client";

import React from "react";

export default function MemberComponent({
  name,
  avatar,
  discordId,
  isAdmin,
  isCurrentUser,
}) {
  const validDiscordId =
    typeof discordId === "string" && /^\d{15,22}$/.test(discordId)
      ? discordId
      : null;
  const profileUrl = validDiscordId
    ? `https://discord.com/users/${validDiscordId}`
    : null;

  const content = (
    <>
      {avatar ? (
        <img
          src={avatar}
          alt={name}
          width={16}
          height={16}
          referrerPolicy="no-referrer"
          className="w-4 h-4 rounded-full object-cover shrink-0"
        />
      ) : (
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
      )}
      <span className="truncate max-w-[140px]">
        {isAdmin && (
          <span className="text-red-400 font-semibold mr-1">[ADMIN]</span>
        )}
        {name} {isCurrentUser && "(Tú)"}
      </span>
    </>
  );

  const className = `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium transition-all ${
    isCurrentUser
      ? "border-white/20 bg-white/10 text-white"
      : "border-white/5 bg-white/[0.03] text-neutral-300"
  } ${profileUrl ? "hover:border-white/25 hover:bg-white/10 hover:text-white" : ""}`;

  if (profileUrl) {
    return (
      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={`Abrir perfil de ${name} en Discord`}
        className={className}
      >
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}
