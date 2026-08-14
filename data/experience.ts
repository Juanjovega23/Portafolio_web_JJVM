export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  bullets: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    id: "arkix",
    role: "Sistemas Internos y Desarrollador Web",
    company: "ARKIX S.A.",
    period: "2021 — 2022",
    summary:
      "Soporte técnico interno y desarrollo de herramientas web para procesos administrativos y operativos.",
    bullets: [
      "Brindé soporte técnico de hardware y software a usuarios internos, resolviendo incidencias y garantizando la continuidad operativa.",
      "Desarrollé soluciones web internas para apoyar procesos administrativos y operativos de la compañía.",
      "Gestioné y analicé datos de forma básica para dar soporte a procesos internos de la organización.",
      "Automaticé tareas repetitivas simples, mejorando la eficiencia operativa del equipo.",
    ],
    tags: ["Soporte técnico", "Desarrollo web interno", "Automatización", "Datos"],
  },
  {
    id: "jh-transportes",
    role: "Operador Logístico",
    company: "JH Transportes",
    period: "2022 — 2024",
    summary:
      "Control de inventarios y trazabilidad de datos dentro de la cadena de suministro, con herramientas digitales.",
    bullets: [
      "Ejecuté operaciones logísticas y de control de inventarios dentro de la cadena de suministro.",
      "Registré, controlé y analicé inventarios mediante herramientas digitales.",
      "Optimicé procesos básicos de control de información para mejorar la trazabilidad de los datos.",
    ],
    tags: ["Inventarios", "Procesos", "Datos", "Trazabilidad", "Herramientas digitales"],
  },
];
