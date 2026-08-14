export type SkillGroup = {
  id: string;
  label: string;
  eyebrow: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Lenguajes y frameworks",
    eyebrow: "stack",
    items: ["JavaScript", "Node.js", "React", "PHP", "Python"],
  },
  {
    id: "databases",
    label: "Bases de datos",
    eyebrow: "data",
    items: [
      "MySQL",
      "SQL",
      "Consultas",
      "Joins",
      "Filtros",
      "Diseño y optimización de bases de datos",
    ],
  },
  {
    id: "tools",
    label: "Herramientas y plataformas",
    eyebrow: "tools",
    items: ["Power BI", "Power Automate", "Excel", "Git"],
  },
  {
    id: "other",
    label: "Otros conocimientos",
    eyebrow: "systems",
    items: [
      "Desarrollo de aplicaciones web internas",
      "Desarrollo de aplicaciones de escritorio",
      "Integración de hardware",
      "Lectores de códigos de barras",
      "Automatización de procesos",
      "Análisis de datos",
    ],
  },
];

export const softSkills: string[] = [
  "Trabajo en equipo",
  "Aprendizaje autónomo",
  "Resolución de problemas",
  "Comunicación",
  "Soporte técnico al usuario",
];
