"use client";

import React from "react";

export default function MessageComponent({ message, currentUser }) {
  const ownerName = message?.owner || "Anónimo";
  const discordId =
    typeof message?.discordId === "string" && /^\d{15,22}$/.test(message.discordId)
      ? message.discordId
      : null;
  const profileUrl = discordId ? `https://discord.com/users/${discordId}` : null;

  const currentDiscordId =
    typeof currentUser === "object" ? currentUser?.discord_id : null;
  const currentUsername =
    typeof currentUser === "object" ? currentUser?.username : currentUser;

  const isSelf =
    Boolean(currentDiscordId && message?.discordId === currentDiscordId) ||
    Boolean(
      currentUsername &&
        ownerName.toLowerCase() === currentUsername.toLowerCase()
    );
  const isAdmin = Boolean(message?.admin);

  let formattedDate = "";
  if (message?.date) {
    try {
      const d = new Date(message.date);
      if (!isNaN(d.getTime())) {
        formattedDate = d.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
      }
    } catch {
      formattedDate = "";
    }
  }

  return (
    <div
      className={`flex flex-col p-3.5 rounded-xl border max-w-[90%] sm:max-w-[75%] shadow-sm ${
        isSelf
          ? "self-end bg-neutral-800/90 border-white/15 text-white"
          : "self-start bg-neutral-900/90 border-white/10 text-neutral-100"
      }`}
    >
      <div className="flex justify-between items-center mb-1.5 gap-4">
        <div className="flex items-center gap-2 min-w-0">
          {message?.avatar && (
            <img
              src={message.avatar}
              alt={ownerName}
              width={20}
              height={20}
              referrerPolicy="no-referrer"
              className="w-5 h-5 rounded-full object-cover border border-white/10 shrink-0"
            />
          )}
          <span
            className={`text-xs sm:text-sm font-semibold tracking-wide truncate ${
              isAdmin ? "text-red-500 font-bold" : "text-neutral-300"
            }`}
          >
            {isAdmin ? "[ADMIN]" : "[USER]"} -{" "}
            {profileUrl ? (
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Abrir perfil de ${ownerName} en Discord`}
                className="hover:underline underline-offset-2 focus:outline-none focus:underline"
              >
                {ownerName}
              </a>
            ) : (
              ownerName
            )}{" "}
            {isSelf && "(Tú)"}
          </span>
        </div>
        {formattedDate && (
          <span className="text-[11px] text-neutral-400 shrink-0 font-mono">
            {formattedDate}
          </span>
        )}
      </div>

      <p className="text-sm sm:text-base leading-relaxed break-words whitespace-pre-wrap">
        {message?.message}
      </p>
    </div>
  );
}
