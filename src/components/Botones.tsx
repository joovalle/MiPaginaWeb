import Link from "next/link";
import { contacto } from "@/data/sitio";
import { RiWhatsappLine } from "./iconos";

export function BotonWhatsapp({ texto = "Escríbeme por WhatsApp" }: { texto?: string }) {
  return (
    <a href={contacto.whatsappUrl} target="_blank" rel="noopener noreferrer" className="boton boton-lleno">
      <RiWhatsappLine size={22} aria-hidden />
      {texto}
    </a>
  );
}

export function BotonLinea({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="boton boton-linea">
      {children}
    </Link>
  );
}
