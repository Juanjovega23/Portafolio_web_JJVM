export type EducationItem = {
  id: string;
  title: string;
  institution: string;
  period: string;
};

export const education: EducationItem[] = [
  {
    id: "ingenieria-software",
    title: "Ingeniería en Software",
    institution: "Tecnológico de Antioquia",
    period: "Actualmente",
  },
  {
    id: "tecnologo-adsi",
    title: "Tecnólogo en Análisis y Desarrollo de Sistemas de Información",
    institution: "SENA",
    period: "2022",
  },
];

export type CertificationItem = {
  id: string;
  title: string;
  institution: string;
  status: string;
};

export const certifications: CertificationItem[] = [
  {
    id: "ingles",
    title: "Inglés",
    institution: "Smart Academia de Idiomas",
    status: "En curso",
  },
];

export type LanguageItem = {
  id: string;
  language: string;
  level: string;
};

export const languages: LanguageItem[] = [
  { id: "es", language: "Español", level: "Nativo" },
  { id: "en", language: "Inglés", level: "B1" },
];
