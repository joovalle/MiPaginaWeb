import type { Metadata } from "next";
import { TarjetaProyecto } from "@/components/TarjetaProyecto";
import { proyectos } from "@/data/sitio";

export const metadata: Metadata = { title: "Proyectos" };

export default function Proyectos() {
  return (
    <div className="contenedor py-10 md:py-16">
      <h1 className="titular entra text-4xl md:text-5xl">
        Mis últimos <span className="text-secondary">proyectos</span>
      </h1>
      <p className="entra mt-5 max-w-2xl text-lg text-white/85">
        Los que tienen flecha están publicados: puedes abrirlos y probarlos.
      </p>
      <div className="entra entra-2 mt-10 grid gap-6 md:grid-cols-2">
        {proyectos.map((p, i) => (
          <TarjetaProyecto key={p.titulo} proyecto={p} prioridad={i < 2} />
        ))}
      </div>
    </div>
  );
}
