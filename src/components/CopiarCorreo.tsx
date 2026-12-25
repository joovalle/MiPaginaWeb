"use client";
import { useState } from "react";
import { contacto } from "@/data/sitio";

export function CopiarCorreo() {
  const [estado, setEstado] = useState("Copiar correo");
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(contacto.correo);
      setEstado("Correo copiado");
    } catch {
      setEstado("No se pudo copiar");
    }
    setTimeout(() => setEstado("Copiar correo"), 2500);
  };
  return (
    <button type="button" onClick={copiar} className="boton boton-linea" aria-live="polite">
      {estado}
    </button>
  );
}
