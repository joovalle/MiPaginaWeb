# Portafolio de Jordán Ovalle

Sitio hecho con Next.js y Tailwind CSS.

- **Cambiar textos, contacto o proyectos:** edita `src/data/sitio.ts`.
- **Imágenes:** van en `public/assets`.
- **Ver en tu computador:** `npm install` y luego `npm run dev`.

## Publicación

El sitio publicado está en la rama `gh-pages` (GitHub Pages). Para generarlo:

```bash
npm run build:pages   # deja el sitio listo en la carpeta out/
```

El contenido de `out/` es lo que se sube a `gh-pages`. En Vercel o con dominio propio basta `npm run build`.
