import { BotonLinea } from "@/components/Botones";

export default function NoEncontrada() {
  return (
    <div className="contenedor flex flex-1 flex-col items-center justify-center py-24 text-center">
      <h1 className="titular text-4xl">Esta página no existe</h1>
      <p className="mb-8 mt-4 text-lg text-white/85">Puede que el enlace haya cambiado.</p>
      <BotonLinea href="/">Volver al inicio</BotonLinea>
    </div>
  );
}
