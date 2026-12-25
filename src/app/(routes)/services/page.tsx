import type { Metadata } from "next";
import { BotonLinea, BotonWhatsapp } from "@/components/Botones";
import { RiBarChartBoxLine, RiComputerLine, RiGraduationCapLine } from "@/components/iconos";

export const metadata: Metadata = { title: "Servicios" };

const servicios = [
  {
    icono: RiComputerLine,
    titulo: "Páginas y sistemas web",
    texto: "Sitios que se ven bien en el celular y que tu equipo puede actualizar por su cuenta.",
    incluye: ["Páginas para negocios y organizaciones", "Paneles de administración", "Publicación en internet"],
  },
  {
    icono: RiBarChartBoxLine,
    titulo: "Análisis de datos",
    texto: "Paneles e informes para entender qué está pasando y decidir con información.",
    incluye: ["Dashboards en Power BI", "Análisis con Python y Excel", "Optimización de procesos"],
  },
  {
    icono: RiGraduationCapLine,
    titulo: "Capacitación",
    texto: "Talleres prácticos para que tú o tu equipo trabajen mejor con herramientas digitales.",
    incluye: ["Análisis y visualización de datos", "Herramientas tecnológicas", "Asesoría digital"],
  },
];

export default function Servicios() {
  return (
    <div className="contenedor py-10 md:py-16">
      <div className="entra max-w-2xl">
        <h1 className="titular text-4xl md:text-5xl">
          Qué puedo <span className="text-secondary">hacer por ti</span>
        </h1>
        <p className="mt-5 text-lg text-white/85">
          Desarrollo web, análisis de datos y capacitación para negocios y organizaciones.
        </p>
      </div>

      <div className="entra entra-2 mt-10 grid gap-6 md:grid-cols-3">
        {servicios.map(({ icono: Icono, titulo, texto, incluye }) => (
          <article key={titulo} className="tarjeta p-7">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary text-noche">
              <Icono size={30} aria-hidden />
            </span>
            <h2 className="titular mt-6 text-2xl">{titulo}</h2>
            <p className="mt-3 text-white/85">{texto}</p>
            <ul className="mt-5 space-y-2">
              {incluye.map((i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden className="mt-[11px] h-2 w-2 flex-none rounded-full bg-secondary" />
                  {i}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="tarjeta mt-8 flex flex-col items-start justify-between gap-6 p-7 md:flex-row md:items-center md:p-9">
        <div>
          <h2 className="titular text-2xl">¿Tienes algo en mente?</h2>
          <p className="mt-2 text-white/85">Cuéntame qué necesitas y vemos cómo resolverlo.</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <BotonWhatsapp />
          <BotonLinea href="/works">Ver proyectos</BotonLinea>
        </div>
      </div>
    </div>
  );
}
