// En GitHub Pages el sitio vive en una subcarpeta (/MiPaginaWeb).
// En un dominio propio o en Vercel, deja PAGES_BASE_PATH sin definir.
const basePath = process.env.PAGES_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

module.exports = nextConfig;
