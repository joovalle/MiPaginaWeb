import Image from "next/image";
import { asset, type Proyecto } from "@/data/sitio";
import { RiArrowRightUpLine } from "./iconos";

export function PanelIlustrado() {
  const barras = [46, 72, 58, 96, 80, 120, 104, 138];
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" role="img" aria-label="Ilustración de un panel con gráficos">
      <rect width="640" height="400" fill="#2b2148" />
      <rect width="640" height="52" fill="#f5741c" />
      <rect x="28" y="19" width="190" height="14" rx="7" fill="#1f1934" />
      <g fill="#3a2d61">
        <rect x="28" y="76" width="280" height="296" rx="18" />
        <rect x="332" y="76" width="280" height="136" rx="18" />
        <rect x="332" y="236" width="280" height="136" rx="18" />
      </g>
      {barras.map((b, i) => (
        <rect key={i} x={52 + i * 30} y={340 - b * 1.6} width="18" height={b * 1.6} rx="6" fill={i % 2 ? "#f5741c" : "#9a7bea"} />
      ))}
      <circle cx="404" cy="144" r="42" fill="none" stroke="#5a4791" strokeWidth="18" />
      <circle cx="404" cy="144" r="42" fill="none" stroke="#f5741c" strokeWidth="18" strokeDasharray="172 264" strokeLinecap="round" transform="rotate(-90 404 144)" />
      <g fill="#7d67b8">
        <rect x="478" y="112" width="106" height="12" rx="6" />
        <rect x="478" y="138" width="78" height="12" rx="6" />
        <rect x="478" y="164" width="92" height="12" rx="6" />
      </g>
      <path d="M356 338L402 306L448 322L494 278L540 290L586 256" fill="none" stroke="#ffb074" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TarjetaProyecto({ proyecto, prioridad }: { proyecto: Proyecto; prioridad?: boolean }) {
  const { titulo, tipo, descripcion, etiquetas, imagen, enlace } = proyecto;
  return (
    <article className="tarjeta group relative flex flex-col overflow-hidden">
      <div className="aspect-[16/10] overflow-hidden bg-black/20">
        {imagen ? (
          <Image
            src={asset(imagen)}
            alt={`Pantalla de ${titulo}`}
            width={960}
            height={600}
            priority={prioridad}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <PanelIlustrado />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-medium text-secondary">{tipo}</p>
        <h3 className="titular mt-1 text-xl">
          {enlace ? (
            <a href={enlace} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
              {titulo}
              <RiArrowRightUpLine aria-hidden className="ml-1 inline align-[-3px]" />
            </a>
          ) : (
            titulo
          )}
        </h3>
        <p className="mb-5 mt-3 text-white/80">{descripcion}</p>
        <ul className="mt-auto flex flex-wrap gap-2">
          {etiquetas.map((e) => (
            <li key={e} className="etiqueta">{e}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
