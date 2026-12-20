import PrimaryButton from "@/component/button/PrimaryButton";

export default function Custom404() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-6 py-16 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
        Error 404
      </p>
      <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
        Página no encontrada
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
        La ruta que buscas no existe o ha sido movida.
      </p>
      <div className="mt-6">
        <PrimaryButton href="/">Volver al inicio</PrimaryButton>
      </div>
    </div>
  );
}
