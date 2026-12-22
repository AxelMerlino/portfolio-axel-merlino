# Portfolio de Axel Maximiliano Merlino

Sitio de una sola página, publicado en https://portfolio-axel-merlino.vercel.app.

## Stack

React, TypeScript, Vite y Tailwind CSS. Los íconos son de Lucide y la tipografía es Archivo, servida desde el propio sitio.

## Desarrollo

Requiere Node.js 22.12 o superior.

```bash
npm install
npm run dev      # desarrollo
npm run lint     # oxlint
npm run build    # chequeo de tipos, build y HTML estático en dist/
npm run preview  # ver el build
```

`npm run build` termina con `scripts/prerender.mjs`, que:

- escribe el contenido y los metadatos (Open Graph, canonical, JSON-LD) en `dist/index.html`, para que buscadores y redes los lean sin ejecutar JavaScript;
- corta el build si hay un archivo local, una sección o un CV enlazado que no existe.

## Dónde está cada cosa

```text
index.html               Título y descripción
public/                  CV, capturas, íconos y og-image.png
scripts/prerender.mjs    Generación del HTML estático
src/data/portfolio.ts    Todo el contenido: textos, experiencia, stack, proyectos y cursos
src/sections/            Una sección de la página por archivo
src/components/          Piezas reutilizables
src/index.css            Colores, tipografía y estilos propios
```

## Tareas frecuentes

**Actualizar el CV.** Reemplazá `public/cv/Axel-Maximiliano-Merlino-CV.pdf` con el mismo nombre. El archivo es público: revisá qué datos personales incluye.

**Cambiar la foto.** Reemplazá `public/axel-merlino.webp` por otra imagen cuadrada.

**Agregar un curso.** Sumalo a `redHatCourses`. Usá el enlace público de Credly (`/badges/…/public_url`): los que empiezan con `/go/` piden iniciar sesión.

**Agregar un proyecto.** Sumalo a `featuredProjects` o `practiceProjects` y guardá la captura en WebP en dos anchos: `public/projects/nombre-720.webp` y `public/projects/nombre-1440.webp`. Si no hay demo, omití `demoUrl`.

**Cambiar el título o la descripción.** Están en `site` (`src/data/portfolio.ts`) y en `index.html`. El build avisa si no coinciden.

**Usar otro dominio.** Actualizá `site.url`, `public/robots.txt` y `public/sitemap.xml`.
