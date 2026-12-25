import Image from "next/image";
import { BotonLinea, BotonWhatsapp } from "@/components/Botones";
import { Constelacion } from "@/components/Constelacion";
import { Roles } from "@/components/Roles";
import { TarjetaProyecto } from "@/components/TarjetaProyecto";
import { asset, proyectos } from "@/data/sitio";

export default function Inicio() {
  return (
    <>
      <section className="portada relative overflow-hidden">
        <Constelacion />
        <div className="contenedor relative grid items-center gap-2 py-6 md:min-h-[calc(100svh-5rem)] md:grid-cols-[0.8fr_1fr] md:gap-10 md:py-10">
          <Image
            src={asset("personaje-inicio.webp")}
            alt=""
            width={643}
            height={898}
            priority
            className="entra mx-auto h-[31svh] min-h-[210px] w-auto md:h-auto md:max-h-[72svh]"
          />
          <div className="entra entra-2 text-center md:text-left">
            <h1 className="titular text-[34px] md:text-5xl">Jordán Ovalle Labrín</h1>
            <div className="mt-2">
              <Roles />
            </div>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/85 md:mx-0 md:text-xl">
              Hago páginas web y paneles de datos para negocios y organizaciones, y enseño a usarlos.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center md:mt-9 md:justify-start">
              <BotonWhatsapp />
              <BotonLinea href="/works">Ver proyectos</BotonLinea>
            </div>
          </div>
        </div>
      </section>

      <section className="contenedor py-14 md:py-20">
        <h2 className="titular text-3xl md:text-4xl">
          Trabajos <span className="text-secondary">recientes</span>
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {proyectos.slice(0, 3).map((p) => (
            <TarjetaProyecto key={p.titulo} proyecto={p} />
          ))}
        </div>
      </section>
    </>
  );
}
