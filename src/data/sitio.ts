// Todos los textos y datos del sitio se editan aquí.

export const asset = (archivo: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/assets/${archivo}`;

export const contacto = {
  whatsappVisible: "+56 9 9915 8553",
  whatsappUrl: `https://wa.me/56999158553?text=${encodeURIComponent(
    "Hola Jordán, vi tu página y quiero conversar sobre un proyecto."
  )}`,
  correo: "jordanovallelabrin@gmail.com",
};

// Números de "Sobre mí". Al agregar un proyecto o un cliente, cambia también el valor.
export const cifras = [
  { id: "experiencia", valor: 11, texto: "años de experiencia profesional" },
  { id: "clientes", valor: 2, texto: "clientes satisfechos" },
  { id: "proyectos", valor: 5, texto: "proyectos finalizados" },
  { id: "herramientas", valor: 6, texto: "herramientas de análisis" },
] as const;

// Quinto proyecto: solo aparece en los números, no en la página de proyectos.
export const estePortafolio = {
  titulo: "Este portafolio",
  tipo: "Sitio web personal",
  descripcion: "Lo estás viendo ahora: pensado para verse bien en celular y computador.",
};

export const trayectoria = [
  {
    titulo: "Experiencia",
    items: [
      { nombre: "UCSC", fecha: "2017 a la fecha" },
      { nombre: "Paneles Arauco", fecha: "2015 a 2017" },
    ],
  },
  {
    titulo: "Estudios",
    items: [
      { nombre: "Magíster en Gestión Industrial", fecha: "2014 a 2017" },
      { nombre: "Ingeniero Civil Industrial", fecha: "2008 a 2014" },
    ],
  },
  {
    titulo: "Formación continua",
    items: [
      { nombre: "Diplomado en Business Analytics", fecha: "Finalizado" },
      { nombre: "Desarrollo web en HTML, CSS y JS", fecha: "2023" },
    ],
  },
];

export const habilidades = [
  { titulo: "Datos", lista: ["Power BI", "Python", "VBA", "SPSS", "Statgraphics", "EViews"] },
  { titulo: "Web", lista: ["HTML", "CSS", "JavaScript", "React", "Node.js"] },
  { titulo: "Programación", lista: ["C++"] },
];

export type Proyecto = {
  titulo: string;
  tipo: string;
  descripcion: string;
  etiquetas: string[];
  imagen?: string;
  enlace?: string;
};

export const proyectos: Proyecto[] = [
  {
    titulo: "Templo Renacer",
    tipo: "Sitio web con administrador",
    descripcion:
      "Página de una iglesia con panel propio: el equipo publica avisos, horarios, fotos y prédicas sin depender de un programador.",
    etiquetas: ["Next.js", "Supabase", "Vercel"],
    imagen: "proyecto-renacer.webp",
    enlace: "https://templo-renacer-web.vercel.app/",
  },
  {
    titulo: "Atlas bíblico",
    tipo: "Mapas interactivos",
    descripcion:
      "Los viajes de Pablo y el Éxodo en mapas animados, con decisiones, distancias y datos de cada lugar.",
    etiquetas: ["JavaScript", "Canvas", "SVG"],
    imagen: "proyecto-atlas.webp",
    enlace: "https://templo-renacer-web.vercel.app/atlas/index.html",
  },
  {
    titulo: "Lumen",
    tipo: "Aplicación web",
    descripcion:
      "Biblia de estudio gratuita con referencias cruzadas, en español, inglés y portugués. Sin cuentas ni anuncios.",
    etiquetas: ["Aplicación web", "Tres idiomas"],
    imagen: "proyecto-lumen.webp",
    enlace: "https://joovalle.github.io/lumen/",
  },
  {
    titulo: "Panel de gastos",
    tipo: "Análisis de datos",
    descripcion:
      "Dashboard que muestra los gastos ejecutados por mes y año y los compara con el presupuesto.",
    etiquetas: ["Power BI", "DAX"],
  },
];

export const redes = [
  { nombre: "Instagram", url: "https://www.instagram.com/jordanovallelabrin/" },
  { nombre: "YouTube", url: "https://youtube.com/@jordanovalle633" },
  { nombre: "X", url: "https://twitter.com/JordanRuben_" },
];
