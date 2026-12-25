"use client";
import { TypeAnimation } from "react-type-animation";

const roles = [
  "Ingeniero Civil Industrial",
  "Magíster en Gestión Industrial",
  "Desarrollador web",
  "Analista de datos",
];

export function Roles() {
  return (
    <p className="titular min-h-[1.4em] text-xl text-secondary md:text-2xl">
      <span className="sr-only">{roles.join(", ")}</span>
      <TypeAnimation
        aria-hidden
        sequence={roles.flatMap((r) => [r, 1800])}
        wrapper="span"
        speed={{ type: "keyStrokeDelayInMs", value: 70 }}
        deletionSpeed={70}
        repeat={Infinity}
      />
    </p>
  );
}
