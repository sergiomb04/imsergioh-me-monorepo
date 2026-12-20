import ChatContainerComponent from "@/component/chat/ChatContainerComponent";
import DiscordAuthButton from "@/component/discord/DiscordAuthButton";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "SergioHub - Chat interactivo",
  description: "Chat interactivo en tiempo real conectado por WebSockets.",
};

export default function InteractiveChatPage() {
  return (
    <div className="min-h-screen w-full text-white flex flex-col justify-between px-4 sm:px-6 py-5 sm:py-6">
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between gap-3">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-800/80 bg-zinc-900/40 px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Proyectos</span>
        </Link>

        <DiscordAuthButton compact nextPath="/projects/interactive-chat" />
      </header>

      <div className="flex-1 flex items-center justify-center my-4 w-full max-w-4xl mx-auto">
        <ChatContainerComponent />
      </div>

      <footer className="w-full max-w-4xl mx-auto text-center text-xs text-zinc-600">
        SergioHub &bull; Proyectos
      </footer>
    </div>
  );
}
