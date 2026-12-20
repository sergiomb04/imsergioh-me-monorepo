"use client";

import { createChatSocket } from "@/lib/chatSocket";
import { useEffect, useRef, useState } from "react";
import MessageComponent from "@/component/chat/MessageComponent";
import MemberComponent from "@/component/chat/MemberComponent";
import { Send, LogOut, Eye, Lock } from "lucide-react";
import { FaDiscord } from "react-icons/fa6";
import { toast } from "sonner";

export default function ChatComponent({
  user,
  authenticated,
  authToken,
  tokenError,
  onLogin,
  onLogout,
}) {
  const messagesEndRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [members, setMembers] = useState([]);
  const [message, setMessage] = useState("");
  const [socketObj, setSocketObj] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState("connecting");

  useEffect(() => {
    setMessages([]);
    setConnectionStatus("connecting");

    const ws = createChatSocket(
      authToken,
      (data) => {
        if (data.type === "MESSAGES") {
          const incoming = Array.isArray(data.payload?.messages)
            ? data.payload.messages
            : [];
          setMessages((prev) => [...prev, ...incoming]);
        } else if (data.type === "MEMBERS") {
          if (Array.isArray(data.payload?.members)) {
            setMembers(data.payload.members);
          } else if (Array.isArray(data.payload?.names)) {
            setMembers(
              data.payload.names.map((name) => ({
                discordId: null,
                username: name,
                avatar: null,
              }))
            );
          }
        } else if (data.type === "ERROR" && data.payload?.message) {
          toast.error(data.payload.message);
        }
      },
      (status) => {
        setConnectionStatus(status);
      }
    );

    setSocketObj(ws);

    return () => {
      ws.close();
    };
  }, [authToken]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const canSend =
    Boolean(authenticated && authToken && socketObj && connectionStatus === "connected");

  const handleSend = (e) => {
    e?.preventDefault();
    const trimmedMessage = message.trim();

    if (!canSend || !trimmedMessage) return;

    const sent = socketObj.send({
      type: "SEND",
      payload: {
        message: trimmedMessage,
      },
    });

    if (sent) {
      setMessage("");
    }
  };

  return (
    <div className="w-full max-w-4xl flex flex-col gap-3">
      <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-4 sm:p-5 flex flex-col gap-3.5">
        {/* Cabecera de Usuario / Estado */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 pb-3">
          {authenticated && user ? (
            <>
              <div className="flex items-center gap-2.5 min-w-0">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.username}
                    width={32}
                    height={32}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover border border-zinc-700/80 shrink-0"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-[#5865F2]/20 border border-[#5865F2]/30 flex items-center justify-center text-[#5865F2] shrink-0">
                    <FaDiscord className="w-4 h-4" />
                  </div>
                )}
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-xs sm:text-sm text-zinc-400">
                    Conectado como
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white truncate">
                    {user.username}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-xs font-medium text-rose-300 hover:text-rose-100 transition-all cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Cerrar sesión</span>
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-center text-zinc-300">
                  <Eye className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    Modo solo lectura
                  </span>
                  <span className="text-[11px] text-zinc-400">
                    Puedes leer mensajes en tiempo real sin iniciar sesión
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onLogin}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#5865F2] hover:bg-[#4752C4] text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <FaDiscord className="w-4 h-4" />
                <span>Iniciar sesión con Discord</span>
              </button>
            </>
          )}
        </div>

        {/* Miembros Activos */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-neutral-400">
            Participantes conectados ({members.length})
          </span>
          <div className="flex gap-2 flex-wrap max-h-20 overflow-y-auto">
            {members.length > 0 ? (
              members.map((member, i) => (
                <MemberComponent
                  key={member.discordId || `${member.username}-${i}`}
                  name={member.username}
                  avatar={member.avatar}
                  discordId={member.discordId}
                  isAdmin={Boolean(member.admin)}
                  isCurrentUser={
                    Boolean(
                      user?.discord_id && member.discordId === user.discord_id
                    ) ||
                    Boolean(
                      user?.username &&
                        member.username?.toLowerCase() ===
                          user.username.toLowerCase()
                    )
                  }
                />
              ))
            ) : (
              <span className="text-xs text-neutral-500 italic">
                Ningún usuario autenticado en la sala todavía.
              </span>
            )}
          </div>
        </div>

        {/* Flujo de Mensajes */}
        <div className="flex flex-col h-[48vh] sm:h-[52vh] min-h-[280px] overflow-y-auto p-3.5 sm:p-4 space-y-3 rounded-xl border border-white/5 bg-neutral-950/70">
          {messages.length === 0 ? (
            <div className="my-auto flex items-center justify-center text-center text-xs sm:text-sm text-neutral-500 py-8">
              No hay mensajes todavía. ¡Sé el primero en escribir!
            </div>
          ) : (
            messages.map((m, i) => (
              <MessageComponent
                key={`${m.date || i}-${i}`}
                message={m}
                currentUser={user}
              />
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Entrada de Mensaje o Aviso de Login */}
        {authenticated && user ? (
          tokenError ? (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
              <span>{tokenError}</span>
            </div>
          ) : (
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 pt-0.5"
            >
              <input
                type="text"
                value={message}
                maxLength={500}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  connectionStatus === "connected"
                    ? "Escribe un mensaje..."
                    : "Conectando al servidor de chat..."
                }
                disabled={connectionStatus !== "connected"}
                className="flex-1 h-11 px-3.5 rounded-xl border border-white/10 bg-neutral-950/80 text-white placeholder:text-neutral-500 outline-none transition focus:border-white/30 text-sm disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={!canSend || !message.trim()}
                aria-label="Enviar mensaje"
                className={`flex items-center justify-center h-11 px-4 rounded-xl font-medium text-sm transition-all ${
                  canSend && message.trim()
                    ? "bg-white text-black hover:bg-neutral-200 cursor-pointer"
                    : "bg-white/5 text-neutral-500 cursor-not-allowed"
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          )
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border border-zinc-800/90 bg-neutral-950/80 px-4 py-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
              <Lock className="w-4 h-4 text-zinc-400 shrink-0" />
              <span>
                Inicia sesión con Discord para participar y enviar mensajes.
              </span>
            </div>
            <button
              type="button"
              onClick={onLogin}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#5865F2] hover:bg-[#4752C4] px-3.5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <FaDiscord className="w-4 h-4" />
              <span>Iniciar sesión con Discord</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
