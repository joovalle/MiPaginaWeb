"use client";
import { useEffect, useRef } from "react";

// Red de puntos del fondo de la portada. Liviana y quieta si la persona pide menos movimiento.
export function Constelacion() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const lienzo = ref.current;
    const c = lienzo?.getContext("2d");
    if (!lienzo || !c) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let cuadro = 0;
    let puntos: { x: number; y: number; vx: number; vy: number; r: number }[] = [];

    const pintar = () => {
      c.clearRect(0, 0, w, h);
      puntos.forEach((p, i) => {
        c.fillStyle = "rgba(255,255,255,.35)";
        c.beginPath();
        c.arc(p.x, p.y, p.r, 0, 7);
        c.fill();
        for (const q of puntos.slice(i + 1)) {
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d > 150) continue;
          c.strokeStyle = `rgba(255,255,255,${0.16 * (1 - d / 150)})`;
          c.beginPath();
          c.moveTo(p.x, p.y);
          c.lineTo(q.x, q.y);
          c.stroke();
        }
      });
    };
    const mover = () => {
      for (const p of puntos) {
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;
      }
      pintar();
      cuadro = requestAnimationFrame(mover);
    };
    const medir = () => {
      const d = Math.min(2, window.devicePixelRatio || 1);
      w = lienzo.clientWidth;
      h = lienzo.clientHeight;
      lienzo.width = w * d;
      lienzo.height = h * d;
      c.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.min(60, Math.round((w * h) / 14000));
      puntos = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: 1 + Math.random() * 2.5,
      }));
      pintar();
    };
    const ro = new ResizeObserver(medir);
    ro.observe(lienzo);
    if (!quieto) cuadro = requestAnimationFrame(mover);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(cuadro);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
}
