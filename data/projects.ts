export type Project = {
  id: string;
  name: string;
  tagline: string;
  period: string;
  technologies: string[];
  description: string;
  features: string[];
  // Rutas locales dentro de /public para imagen principal y capturas.
  // Dejar vacío hasta contar con capturas reales del sistema.
  image: string | null;
  screenshots: string[];
  // No inventar enlaces: dejar en null hasta tener URLs reales.
  githubUrl: string | null;
  demoUrl: string | null;
  featured: boolean;
};

export const projects: Project[] = [
  {
    id: "lola-jeans",
    name: "Lola Jeans — Sistema de Inventario",
    tagline: "Aplicación de escritorio para la gestión integral de inventarios.",
    period: "2024 — 2025",
    technologies: ["JavaScript", "PHP", "MySQL"],
    description:
      "Desarrollé una aplicación de escritorio para la gestión integral de inventarios, con base de datos propia y control de stock en tiempo real.",
    features: [
      "Diseño y administración de la base de datos en MySQL",
      "Optimización de consultas para mejorar el rendimiento",
      "Funcionalidades CRUD completas",
      "Control de productos y movimientos de inventario",
      "Integración de un lector de códigos de barras",
      "Automatización del registro de productos",
      "Reducción de errores manuales",
      "Control de stock en tiempo real",
      "Mejora en la eficiencia y precisión de los procesos de inventario",
    ],
    image: null,
    screenshots: [],
    githubUrl: null,
    demoUrl: null,
    featured: true,
  },
];
