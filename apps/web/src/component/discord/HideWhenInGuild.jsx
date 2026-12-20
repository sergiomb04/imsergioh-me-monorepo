"use client";

import { useDiscordAuth } from "@/context/DiscordAuthContext";

export default function HideWhenInGuild({ children }) {
  const { authenticated, isInGuild } = useDiscordAuth();

  if (authenticated && isInGuild) {
    return null;
  }

  return children;
}
