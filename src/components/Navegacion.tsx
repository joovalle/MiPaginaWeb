"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  RiHome4Line,
  RiAccountPinCircleLine,
  RiToolsLine,
  RiBriefcase2Line,
  RiMessage3Line,
} from "./iconos";

const secciones = [
  { nombre: "Inicio", ruta: "/", icono: RiHome4Line },
  { nombre: "Sobre mí", ruta: "/about", icono: RiAccountPinCircleLine },
  { nombre: "Servicios", ruta: "/services", icono: RiToolsLine },
  { nombre: "Proyectos", ruta: "/works", icono: RiBriefcase2Line },
  { nombre: "Contacto", ruta: "/contact", icono: RiMessage3Line },
];

export function Navegacion() {
  const actual = (usePathname() ?? "/").replace(/\/$/, "") || "/";

  return (
    <>
      <header className="sticky top-0 z-30 bg-noche/85 backdrop-blur-md">
        <div className="contenedor flex h-16 items-center justify-center md:h-20 md:justify-between">
          <Link href="/" className="titular text-2xl" aria-label="JDev, ir al inicio">
            J<span className="text-secondary">Dev</span>
          </Link>
          <nav aria-label="Secciones" className="hidden md:block">
            <ul className="flex gap-1">
              {secciones.map(({ nombre, ruta }) => (
                <li key={ruta}>
                  <Link
                    href={ruta}
                    aria-current={actual === ruta ? "page" : undefined}
                    className="block rounded-full px-4 py-2.5 font-medium text-white/80 transition-colors hover:text-white aria-[current=page]:bg-white/10 aria-[current=page]:text-secondary"
                  >
                    {nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <nav
        aria-label="Secciones"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-noche/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <ul className="grid grid-cols-5">
          {secciones.map(({ nombre, ruta, icono: Icono }) => (
            <li key={ruta}>
              <Link
                href={ruta}
                aria-current={actual === ruta ? "page" : undefined}
                className="flex h-16 flex-col items-center justify-center gap-1 text-[12.5px] font-medium text-white/75 aria-[current=page]:text-secondary"
              >
                <Icono size={23} aria-hidden />
                {nombre}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
