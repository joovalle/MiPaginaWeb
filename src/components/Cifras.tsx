"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { asset, cifras, contacto, estePortafolio, habilidades, proyectos, trayectoria, type Proyecto } from "@/data/sitio";
import { RiArrowRightUpLine } from "./iconos";
import { PanelIlustrado } from "./TarjetaProyecto";

type Id = (typeof cifras)[number]["id"];

// Cuenta desde cero cuando el número aparece en pantalla y cada vez que se toca.
function Contador({ valor, vuelta }: { valor: number; vuelta: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(valor);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cuadro = 0;
    const contar = () => {
      const inicio = performance.now();
      const paso = (t: number) => {
        const f = Math.min(1, (t - inicio) / 900);
        setN(Math.round(valor * (1 - (1 - f) ** 3)));
        if (f < 1) cuadro = requestAnimationFrame(paso);
      };
      cuadro = requestAnimationFrame(paso);
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      contar();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(cuadro);
      setN(valor);
    };
  }, [valor, vuelta]);

  return <span ref={ref}>{n}</span>;
}

function Experiencia() {
  const trabajos = [...trayectoria[0].items].reverse();
  return (
    <>
      <h3 className="titular text-2xl">Mi recorrido</h3>
      <ol className="mt-6 grid gap-6 md:grid-cols-2 md:gap-0">
        {trabajos.map(({ nombre, fecha }) => (
          <li key={nombre} className="relative border-l-4 border-secondary pl-5 md:border-l-0 md:border-t-4 md:pl-0 md:pt-5">
            <span className="absolute -left-[12px] top-1 h-5 w-5 rounded-full border-4 border-secondary bg-ciruela md:-top-[12px] md:left-0" />
            <span className="block text-xl font-semibold">{nombre}</span>
            <span className="text-secondary">{fecha}</span>
          </li>
        ))}
      </ol>
    </>
  );
}

function Cara({ color, nombre }: { color: string; nombre: string }) {
  const [salto, setSalto] = useState(0);
  return (
    <button type="button" aria-label={`${nombre}: tócalo para saludar`} onClick={() => setSalto((s) => s + 1)} className="rounded-full">
      <svg key={salto} viewBox="-50 -50 100 100" className={`h-24 w-24 overflow-visible md:h-32 md:w-32 ${salto ? "saluda" : ""}`} aria-hidden>
        <g className="chispas" stroke={color} strokeWidth="5" strokeLinecap="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <path key={a} d="M0-51V-58" transform={`rotate(${a})`} />
          ))}
        </g>
        <circle r="42" fill={color} />
        <g fill="none" stroke="#1f1934" strokeWidth="6" strokeLinecap="round">
          <path className="ojo-izq" d="M-15-13V-6" />
          <path className="ojo-der" d="M15-13V-6" />
          <path className="guino" d="M8-9Q15-15 22-9" />
          <path d="M-20 9Q0 32 20 9" />
        </g>
      </svg>
    </button>
  );
}

function Clientes() {
  return (
    <>
      <h3 className="titular text-2xl">Dos clientes felices y un lugar para ti</h3>
      <p className="mt-2 text-white/80">Toca las caritas para que te saluden.</p>
      <div className="mt-11 flex flex-wrap items-center gap-6 md:gap-11">
        <Cara color="#f5741c" nombre="Primer cliente" />
        <Cara color="#a78bfa" nombre="Segundo cliente" />
        <a
          href={contacto.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 rounded-full"
        >
          <span className="titular grid h-24 w-24 flex-none place-items-center rounded-full border-4 border-dashed border-white/50 text-4xl transition-colors group-hover:border-secondary group-hover:bg-secondary group-hover:text-noche md:h-32 md:w-32">
            ?
          </span>
          <span>
            <span className="block text-xl font-semibold">¿Eres el próximo?</span>
            <span className="text-secondary underline underline-offset-4">Escríbeme por WhatsApp</span>
          </span>
        </a>
      </div>
    </>
  );
}

function Proyectos() {
  const lista: (Omit<Proyecto, "etiquetas"> & { propio?: boolean })[] = [...proyectos, { ...estePortafolio, propio: true }];
  const [i, setI] = useState(0);
  const p = lista[i];
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_1.35fr] md:gap-9">
      <div>
        <h3 className="titular text-2xl">Elige uno y míralo</h3>
        <ul className="mt-5 flex flex-wrap gap-2 md:flex-col">
          {lista.map(({ titulo }, n) => (
            <li key={titulo}>
              <button
                type="button"
                aria-pressed={n === i}
                onClick={() => setI(n)}
                onMouseEnter={() => setI(n)}
                className="min-h-[46px] rounded-2xl bg-white/10 px-4 py-2 text-left font-semibold transition-colors aria-pressed:bg-secondary aria-pressed:text-noche md:w-full md:px-5"
              >
                {titulo}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div key={i} className="entra">
        <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-black/20">
          {p.imagen ? (
            <Image src={asset(p.imagen)} alt={`Pantalla de ${p.titulo}`} width={960} height={600} className="h-full w-full object-cover object-top" />
          ) : p.propio ? (
            <div className="portada titular grid h-full place-items-center text-6xl md:text-8xl">
              <span>
                J<span className="text-secondary">Dev</span>
              </span>
            </div>
          ) : (
            <PanelIlustrado />
          )}
        </div>
        <p className="mt-4 font-medium text-secondary">{p.tipo}</p>
        <p className="mt-1 text-white/85 md:min-h-[3.4em]">{p.descripcion}</p>
        {p.enlace && (
          <a href={p.enlace} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-[44px] items-center gap-1 font-semibold underline underline-offset-4 hover:text-secondary">
            Abrir {p.titulo}
            <RiArrowRightUpLine aria-hidden />
          </a>
        )}
      </div>
    </div>
  );
}

function Herramientas() {
  return (
    <>
      <h3 className="titular text-2xl">Con qué analizo datos</h3>
      <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
        {habilidades[0].lista.map((h, i) => (
          <li key={h} className="entra rounded-2xl bg-white/10 px-5 py-5 text-lg font-semibold" style={{ animationDelay: `${i * 70}ms` }}>
            {h}
          </li>
        ))}
      </ul>
    </>
  );
}

const paneles: Record<Id, () => JSX.Element> = {
  experiencia: Experiencia,
  clientes: Clientes,
  proyectos: Proyectos,
  herramientas: Herramientas,
};

export function Cifras() {
  const [activa, setActiva] = useState<Id>("proyectos");
  const [vuelta, setVuelta] = useState(0);
  const Panel = paneles[activa];

  return (
    <section className="bg-[#161127]" aria-label="Mi trabajo en números">
      <div className="contenedor py-8 md:py-12">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {cifras.map(({ id, valor, texto }) => (
            <button
              key={id}
              type="button"
              aria-pressed={activa === id}
              aria-controls="detalle-cifra"
              onClick={() => {
                setActiva(id);
                setVuelta((v) => v + 1);
              }}
              className="group flex flex-col rounded-3xl bg-ciruela p-4 text-left ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:ring-secondary aria-pressed:bg-secondary aria-pressed:text-noche aria-pressed:ring-secondary md:p-6"
            >
              <span className="titular block text-5xl text-secondary group-aria-pressed:text-noche md:text-6xl">
                <span className="sr-only">{valor}</span>
                <span aria-hidden>
                  <Contador valor={valor} vuelta={activa === id ? vuelta : 0} />
                </span>
              </span>
              <span className="mt-1 block font-medium leading-snug">{texto}</span>
            </button>
          ))}
        </div>
        <div id="detalle-cifra" className="mt-3 rounded-3xl bg-ciruela p-5 ring-1 ring-inset ring-white/10 md:p-9">
          <div key={activa} className="entra">
            <Panel />
          </div>
        </div>
      </div>
    </section>
  );
}
