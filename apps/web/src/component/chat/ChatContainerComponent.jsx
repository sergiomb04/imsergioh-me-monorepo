"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import ChatComponent from "@/component/chat/ChatComponent";
import { useDiscordAuth } from "@/context/DiscordAuthContext";

export default function ChatContainerComponent() {
  const { user, authenticated, loading, login, logout } = useDiscordAuth();
  const [chatToken, setChatToken] = useState(null);
  const [tokenLoading, setTokenLoading] = useState(false);
  const [tokenError, setTokenError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    if (!authenticated) {
      setChatToken(null);
      setTokenError(null);
      setTokenLoading(false);
      return;
    }

    async function fetchChatToken() {
      setTokenLoading(true);
      setTokenError(null);
      try {
        const res = await fetch("/api/chat/token", {
          method: "GET",
          credentials: "same-origin",
          cache: "no-store",
        });

        if (!res.ok) {
          if (!cancelled) {
            setChatToken(null);
            setTokenError("No se pudo obtener el token de autenticación del chat.");
          }
          return;
        }

        const data = await res.json();
        if (!cancelled) {
          setChatToken(data?.token || null);
        }
      } catch {
        if (!cancelled) {
          setChatToken(null);
          setTokenError("Error de red al autenticar con el chat.");
        }
      } finally {
        if (!cancelled) {
          setTokenLoading(false);
        }
      }
    }

    fetchChatToken();

    return () => {
      cancelled = true;
    };
  }, [authenticated, user?.discord_id]);

  if (loading || (authenticated && tokenLoading)) {
    return (
      <div className="flex flex-col items-center justify-center p-12 gap-3">
        <Loader2 className="w-6 h-6 text-zinc-400 animate-spin" />
        <span className="text-xs text-zinc-500 font-mono">
          Iniciando sala de chat...
        </span>
      </div>
    );
  }

  return (
    <ChatComponent
      user={user}
      authenticated={authenticated}
      authToken={chatToken}
      tokenError={tokenError}
      onLogin={() => login("/projects/interactive-chat")}
      onLogout={logout}
    />
  );
}
