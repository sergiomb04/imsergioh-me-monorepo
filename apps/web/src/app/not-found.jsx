import PrimaryButton from "@/component/button/PrimaryButton";

export default function Custom404() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-6 py-16 text-center">
      <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-zinc-400">
        Error 404
      </p>
      <h1 className="mt-2 font-montserrat text-3xl sm:text-4xl font-bold tracking-tight text-white">
        Página no encontrada
      </h1>
      <p className="mt-3 text-base leading-relaxed text-zinc-300">
        La ruta que buscas no existe o ha sido movida.
      </p>
      <div className="mt-7">
        <PrimaryButton href="/">Volver al inicio</PrimaryButton>
      </div>
    </div>
  );
}
