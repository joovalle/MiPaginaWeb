import type { Metadata } from "next";
import Image from "next/image";
import { asset, cifras, habilidades, trayectoria } from "@/data/sitio";

export const metadata: Metadata = { title: "Sobre mí" };

export default function SobreMi() {
  return (
    <>
      <section className="overflow-hidden">
        <div className="contenedor grid items-end gap-6 pt-10 md:grid-cols-[1.1fr_1fr] md:gap-10 md:pt-16">
          <div className="entra pb-2 md:self-center md:pb-12">
            <h1 className="titular text-4xl md:text-5xl">
              Ingeniería, datos y <span className="text-secondary">diseño web</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">
              Soy Ingeniero Civil Industrial, apasionado por el diseño web y por el análisis y la visualización de
              datos. Combino mi formación en ingeniería con la creación de experiencias digitales.
            </p>
            <p className="mt-4 max-w-xl text-lg text-white/85">
              Disfruto explorar datos y convertirlos en información clara, que ayude a tomar decisiones.
            </p>
          </div>
          <Image
            src={asset("personaje-trabajando.webp")}
            alt=""
            width={822}
            height={898}
            priority
            className="entra entra-2 -mr-5 ml-auto w-[92%] max-w-[380px] md:-mr-8 md:w-full md:max-w-none"
          />
        </div>
      </section>

      <section className="bg-secondary text-noche">
        <dl className="contenedor grid grid-cols-2 gap-x-6 gap-y-7 py-9 md:grid-cols-4">
          {cifras.map(({ valor, texto }) => (
            <div key={texto} className="flex flex-col-reverse justify-end">
              <dt className="font-medium leading-snug">{texto}</dt>
              <dd className="titular text-5xl">{valor}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="contenedor grid gap-10 py-14 md:grid-cols-3 md:py-20">
        {trayectoria.map(({ titulo, items }) => (
          <div key={titulo}>
            <h2 className="titular text-2xl">{titulo}</h2>
            <ul className="mt-5 space-y-4">
              {items.map(({ nombre, fecha }) => (
                <li key={nombre} className="tarjeta px-5 py-4">
                  <span className="block font-semibold">{nombre}</span>
                  <span className="text-secondary">{fecha}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="contenedor pb-16 md:pb-24">
        <h2 className="titular text-2xl">Herramientas</h2>
        <dl className="mt-5 space-y-5">
          {habilidades.map(({ titulo, lista }) => (
            <div key={titulo} className="grid gap-2 md:grid-cols-[150px_1fr]">
              <dt className="pt-0.5 font-semibold text-secondary">{titulo}</dt>
              <dd className="flex flex-wrap gap-2">
                {lista.map((h) => (
                  <span key={h} className="etiqueta">{h}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
