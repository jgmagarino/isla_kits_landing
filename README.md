# IslaKits Landing

Landing page oficial de **IslaKits**, una aplicación móvil para mantenedores de kits solares. Presenta las funciones de la app, muestra capturas reales de la interfaz y ofrece la descarga directa del APK para Android.

## Características

- Diseño responsive con estética Material 3.
- Paleta de colores y tipografías de marca (Poppins para títulos, Inter para texto) configuradas con Tailwind CSS v4.
- Hero con una captura real de la aplicación dentro de un mockup de teléfono.
- Galería de capturas con descripciones y enlace a cada imagen completa.
- Secciones de historia, filosofía del proyecto y contacto directo por WhatsApp.
- Iconografía con `lucide-astro`.

## Stack

- [Astro](https://astro.build/) 7
- Tailwind CSS 4 mediante `@tailwindcss/vite`
- TypeScript
- lucide-astro

## Desarrollo

Requiere Node.js `>= 22.23.4`.

```sh
npm install
npm run dev
```

El servidor de desarrollo se inicia en `http://localhost:4321`.

Para generar y previsualizar la versión de producción:

```sh
npm run build
npm run preview
```

El resultado del build se genera en `dist/`.

## Estructura

```text
public/
  capturas/          Capturas reales de la aplicación
  favicon.svg        Icono del sitio
src/
  components/        Componentes de la landing
  pages/index.astro  Página principal
  styles/global.css  Tema de Tailwind: colores, fuentes y animaciones
  config.ts          URL de descarga y datos de contacto
astro.config.mjs     Configuración de Astro y Tailwind
```

## Configuración

- **Descarga del APK:** `DOWNLOAD_URL` en `src/config.ts` apunta al APK publicado en el release `v1.0` de GitHub.
- **Contacto:** `WHATSAPP_URL` y `WHATSAPP_LABEL` en `src/config.ts`.
- **Marca:** la paleta y las fuentes se definen con `@theme` en `src/styles/global.css`.

## Despliegue

La landing se publica automáticamente en GitHub Pages al hacer push a `main` mediante `.github/workflows/deploy.yml`.

- **URL:** [https://jgmagarino.github.io/isla_kits_landing/](https://jgmagarino.github.io/isla_kits_landing/)
- Antes del primer despliegue, habilita Pages en **Settings → Pages** y selecciona **GitHub Actions** como fuente.
- El subdirectorio del proyecto se define con `site` y `base` en `astro.config.mjs`.

## Repositorio

[https://github.com/jgmagarino/isla_kits_landing](https://github.com/jgmagarino/isla_kits_landing)
