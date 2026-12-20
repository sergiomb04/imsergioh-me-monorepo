import CounterComponent from "@/component/project/counter/CounterComponent";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "SergioHub - Contador",
  description: "Contador interactivo de estado en React.",
};

export default function CounterPage() {
  return (
    <div className="min-h-screen w-full text-white flex flex-col justify-between px-4 sm:px-6 py-6">
      <header className="w-full max-w-md mx-auto flex items-center justify-between">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-800/80 bg-zinc-900/40 px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Proyectos</span>
        </Link>
      </header>

      <div className="flex-1 flex items-center justify-center my-6">
        <CounterComponent />
      </div>

      <footer className="w-full max-w-md mx-auto text-center text-xs text-zinc-600">
        SergioHub &bull; Proyectos
      </footer>
    </div>
  );
}
