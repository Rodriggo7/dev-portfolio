# Rodrigo Rivera | Portfolio

Portfolio personal desarrollado con React, Vite y Tailwind CSS. El sitio presenta mi perfil profesional, stack tecnico, proyectos destacados, experiencia, formacion y canales de contacto.

## Tecnologias

- React
- Vite
- Tailwind CSS
- Formspree para el formulario de contacto
- Google Fonts y Material Symbols

## Estructura

```text
portfolio-dev/
|-- public/
|   |-- projects/               # capturas de los proyectos (opcional)
|   |-- cv-rodrigo-rivera.pdf
|   |-- foto-cv.JPG
|   `-- Gojo.jpg
|-- src/
|   |-- components/
|   |   |-- About.jsx
|   |   |-- Contact.jsx
|   |   |-- Experience.jsx
|   |   |-- Header.jsx
|   |   |-- Hero.jsx
|   |   |-- Projects.jsx
|   |   `-- TechStack.jsx
|   |-- data/
|   |   `-- portfolio.js
|   |-- App.jsx
|   |-- index.css
|   `-- main.jsx
|-- index.html
|-- package.json
`-- vite.config.js
```

## Como ejecutar el proyecto

Instalar dependencias:

```bash
pnpm install
```

Iniciar el entorno de desarrollo:

```bash
pnpm dev
```

Generar build de produccion:

```bash
pnpm build
```

Previsualizar el build:

```bash
pnpm preview
```

Ejecutar lint:

```bash
pnpm lint
```

## Personalizacion

La informacion principal del portfolio se encuentra en:

```text
src/data/portfolio.js
```

Desde ese archivo se pueden editar:

- Datos personales
- Stack tecnico
- Proyectos
- Experiencia laboral
- Educacion
- Links de GitHub, LinkedIn y correo

Cada proyecto acepta estos campos:

- `title`, `description`, `tags`: contenido de la tarjeta.
- `type`: categoria que se muestra como badge (`Proyecto profesional`, `Proyecto academico`, `Challenge de practica`).
- `icon`: nombre de un icono de Material Symbols para el placeholder cuando no hay imagen.
- `github` / `demo`: si quedan en `null` o vacios, el enlace no se renderiza.
- `demoLabel`: texto del boton principal (por defecto `Ver Demo`).
- `demoNote`: aclaracion opcional bajo la tarjeta (por ejemplo, acceso restringido).
- `image`: ruta dentro de `public/`. Si el archivo no existe, se muestra un placeholder con el icono y el titulo del proyecto.

Los componentes visuales estan separados por seccion dentro de `src/components/`.

## Assets

Los archivos publicos se ubican en `public/`. Actualmente el portfolio usa:

- `foto-cv.JPG` para la imagen principal
- `cv-rodrigo-rivera.pdf` para el enlace al CV
- `Gojo.jpg` como favicon temporal
- `projects/` para las capturas de cada proyecto

Las capturas se declaran en `src/data/portfolio.js` como `/projects/<slug>.webp`. Formato recomendado: 1200x800 (3:2), WebP y menos de 200 KB. Si el archivo falta, la tarjeta muestra un placeholder con el icono y el titulo, por lo que el sitio no se rompe.

## Contacto

El formulario de contacto esta conectado a Formspree desde `src/components/Contact.jsx`. Para usar otra cuenta o endpoint, reemplazar la URL dentro de `fetch()`.

## Deploy

El proyecto puede publicarse en servicios compatibles con Vite, como Vercel, Netlify o GitHub Pages. El comando de build es:

```bash
pnpm build
```

La carpeta de salida es:

```text
dist/
```
