import { contacto, redes } from "@/data/sitio";
import { RiInstagramLine, RiPinterestLine, RiTwitterXFill, RiYoutubeLine } from "./iconos";

const iconos: Record<string, typeof RiInstagramLine> = {
  Instagram: RiInstagramLine,
  YouTube: RiYoutubeLine,
  Pinterest: RiPinterestLine,
  X: RiTwitterXFill,
};

export function Pie() {
  return (
    <footer className="mt-auto bg-black/20 pb-16 md:pb-0">
      <div className="contenedor flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
        <p className="text-center text-white/75 md:text-left">
          Jordán Ovalle Labrín, Concepción, Chile
          <br />
          <a className="hover:text-secondary" href={`mailto:${contacto.correo}`}>
            {contacto.correo}
          </a>
        </p>
        <ul className="flex gap-1">
          {redes.map(({ nombre, url }) => {
            const Icono = iconos[nombre];
            return (
              <li key={nombre}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={nombre}
                  className="grid h-11 w-11 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-secondary"
                >
                  <Icono size={24} aria-hidden />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
