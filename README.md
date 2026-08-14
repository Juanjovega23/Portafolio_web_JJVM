# Portafolio — Juan José Vega Méndez

Portafolio profesional y estático de **Juan José Vega Méndez**, Desarrollador de Software Junior / Full Stack Junior, construido para presentar su perfil a reclutadores.

Sitio en vivo: _(agregar URL de Vercel una vez desplegado)_

## Qué es este proyecto

Un sitio 100% frontend, sin backend ni base de datos, hecho para mostrar:

- Perfil profesional y stack técnico
- Experiencia laboral (ARKIX S.A. y JH Transportes)
- Proyecto destacado: **Lola Jeans — Sistema de Inventario**
- Formación académica, certificaciones e idiomas
- Un formulario de contacto simple vía `mailto:`

Toda la información vive en archivos de datos dentro de `data/`, separada de los componentes visuales, para poder actualizarla sin tocar código de UI.

## Tecnologías utilizadas

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)

Sin backend, sin base de datos, sin autenticación, sin APIs externas. Todo el contenido es estático y local.

## Instalación

Requisitos: Node.js 18.18 o superior.

```bash
git clone <url-de-tu-repositorio>
cd <nombre-del-repositorio>
npm install
```

## Ejecución local

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

Otros comandos disponibles:

```bash
npm run build   # build de producción
npm run start   # sirve el build de producción
npm run lint    # linting con next lint
```

## Estructura del proyecto

```
app/                 Rutas de Next.js (App Router)
  layout.tsx          Layout raíz: fuentes, metadata SEO/OG
  page.tsx             Ensambla todas las secciones de la página
  globals.css          Estilos globales y utilidades CSS
  favicon.svg           (movido a /public)

components/          Componentes de UI, uno por sección
  Navbar.tsx
  Hero.tsx
  About.tsx
  Skills.tsx
  Experience.tsx
  ExperienceCard.tsx
  FeaturedProject.tsx
  Education.tsx
  Languages.tsx        (certificaciones + idiomas)
  Contact.tsx
  Footer.tsx

data/                 Contenido editable, sin tocar componentes
  profile.ts            Nombre, contacto, redes, textos del hero
  skills.ts              Tecnologías y habilidades blandas
  experience.ts           Experiencia laboral
  projects.ts              Proyectos (Lola Jeans + arquitectura para futuros)
  education.ts              Educación, certificaciones, idiomas

public/               Archivos estáticos
  favicon.svg
  projects/lola-jeans/    Carpeta reservada para capturas del proyecto
```

Las animaciones de aparición (`fade-up`) se aplican con CSS puro (`@keyframes` en `globals.css`), por lo que el contenido siempre es visible incluso si JavaScript tarda en cargar o falla — no dependen de scroll ni de un observer.

## Cómo agregar un nuevo proyecto

Edita `data/projects.ts` y agrega un nuevo objeto al arreglo `projects`, siguiendo el mismo formato que el proyecto **Lola Jeans**. Puedes dejar `image`, `screenshots`, `githubUrl` y `demoUrl` en `null` o `[]` hasta tener el contenido real; los botones de la interfaz se deshabilitan automáticamente cuando faltan.

## Cómo modificar la información personal

Toda la información de contacto, redes sociales y textos del hero vive en `data/profile.ts`. Los enlaces de GitHub y LinkedIn están vacíos por defecto (`""`) hasta que se completen con las URLs reales; mientras tanto, la interfaz los muestra como "por configurar" en lugar de enlaces rotos.

## Cómo agregar capturas de pantalla del proyecto destacado

1. Coloca las imágenes dentro de `public/projects/lola-jeans/`.
2. En `data/projects.ts`, actualiza el campo `image` con la ruta de la imagen principal (por ejemplo `/projects/lola-jeans/principal.png`) y agrega las rutas adicionales al arreglo `screenshots`.

## Despliegue en Vercel

1. Sube este proyecto a un repositorio de GitHub.
2. Entra a [vercel.com](https://vercel.com/) e inicia sesión con tu cuenta de GitHub.
3. Selecciona **Add New → Project** y elige el repositorio recién creado.
4. Vercel detecta automáticamente que es un proyecto Next.js — no requiere configuración adicional ni variables de entorno.
5. Haz clic en **Deploy** y espera a que finalice el build.
6. Cada nuevo `push` a la rama principal desplegará automáticamente una nueva versión.

## Licencia

Uso personal — Juan José Vega Méndez.
