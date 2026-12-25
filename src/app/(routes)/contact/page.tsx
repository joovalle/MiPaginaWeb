import type { Metadata } from "next";
import Image from "next/image";
import { BotonWhatsapp } from "@/components/Botones";
import { CopiarCorreo } from "@/components/CopiarCorreo";
import { RiMailLine } from "@/components/iconos";
import { asset, contacto } from "@/data/sitio";

export const metadata: Metadata = { title: "Contacto" };

export default function Contacto() {
  return (
    <div className="contenedor grid flex-1 gap-8 pt-10 md:grid-cols-[1.15fr_1fr] md:gap-12 md:pt-16">
      <div className="entra md:self-center md:pb-16">
        <h1 className="titular text-4xl md:text-5xl">
          Conversemos sobre <span className="text-secondary">tu proyecto</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-white/85">
          Cuéntame qué necesitas, para cuándo y si ya tienes algo avanzado.
        </p>

        <section className="tarjeta mt-8 p-6 md:p-7">
          <h2 className="font-semibold text-secondary">WhatsApp</h2>
          <p className="titular mb-5 mt-1 text-2xl">{contacto.whatsappVisible}</p>
          <BotonWhatsapp texto="Abrir WhatsApp" />
        </section>

        <section className="tarjeta mt-5 p-6 md:p-7">
          <h2 className="font-semibold text-secondary">Correo</h2>
          <p className="mb-5 mt-1 text-[clamp(17px,4.9vw,22px)] font-semibold">{contacto.correo}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${contacto.correo}`} className="boton boton-linea">
              <RiMailLine size={22} aria-hidden />
              Enviar correo
            </a>
            <CopiarCorreo />
          </div>
        </section>
      </div>
      <Image
        src={asset("personaje-contacto.webp")}
        alt=""
        width={800}
        height={899}
        priority
        className="entra entra-2 mx-auto w-full max-w-[320px] self-end md:max-w-none"
      />
    </div>
  );
}
