import type { Metadata } from "next";
import "@fontsource/prosto-one/400.css";
import "@fontsource-variable/figtree";
import "./globals.css";
import { Navegacion } from "@/components/Navegacion";
import { Pie } from "@/components/Pie";

const sitio = process.env.NEXT_PUBLIC_SITE_URL ?? "https://joovalle.github.io/MiPaginaWeb";
const titulo = "Jordán Ovalle | Páginas web y análisis de datos en Concepción";
const descripcion =
  "Ingeniero Civil Industrial. Desarrollo páginas web, paneles en Power BI y capacitaciones para negocios y organizaciones en Concepción, Chile.";

export const metadata: Metadata = {
  metadataBase: new URL(sitio),
  title: { default: titulo, template: "%s | Jordán Ovalle" },
  description: descripcion,
  authors: [{ name: "Jordán Ovalle Labrín" }],
  openGraph: {
    type: "website",
    locale: "es_CL",
    title: titulo,
    description: descripcion,
    url: `${sitio}/`,
    images: [{ url: `${sitio}/assets/compartir.jpg`, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  themeColor: "#1f1934",
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="font-sans">
        <Navegacion />
        <main className="flex flex-1 flex-col">{children}</main>
        <Pie />
      </body>
    </html>
  );
}
