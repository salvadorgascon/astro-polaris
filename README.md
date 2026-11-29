# astro-polaris
Plantilla para construir sitios web con Astro

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **¿Ya tienes experiencia?** Puedes borrar este archivo. ¡Que te diviertas!

## ⚙️ Configuración del sitio

### Nombre del proyecto

Actualiza el nombre del proyecto en `package.json`. También debes actualizar el nombre del sitio (`siteName`) y su descripción (`description`) en `src/config/settings.ts`.

### URL del sitio

Antes de desplegar el sitio, sustituye `https://example.com` por la URL pública de tu proyecto en estos archivos:

- `astro.config.mjs`, en la propiedad `site`. Astro la utiliza, entre otras cosas, para generar el sitemap.
- `public/robots.txt`, en la URL del sitemap.
- `src/config/settings.ts`, en la propiedad `url`, utilizada por la configuración del sitio.

### Tipografías

Actualmente, el sitio usa **Montserrat** para los títulos y **Inter** para el cuerpo del texto. Ambas fuentes están definidas en `astro.config.mjs`.

### Colores

Los colores del sitio están definidos en `src/styles/theme.css`.

## 🚀 Estructura del proyecto

Dentro de tu proyecto de Astro encontrarás las siguientes carpetas y archivos:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

Para obtener más información sobre la estructura de carpetas de un proyecto de Astro, consulta [nuestra guía sobre la estructura del proyecto](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Comandos

Todos los comandos se ejecutan desde una terminal, en la raíz del proyecto:

| Comando                   | Acción                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Instala las dependencias                         |
| `npm run dev`             | Inicia el servidor de desarrollo local en `localhost:4321` |
| `npm run build`           | Compila el sitio para producción en `./dist/`    |
| `npm run preview`         | Previsualiza localmente la compilación antes de desplegarla |
| `npm run astro ...`       | Ejecuta comandos de la CLI como `astro add` y `astro check` |
| `npm run astro -- --help` | Muestra la ayuda de la CLI de Astro              |

## 👀 ¿Quieres saber más?

Consulta [nuestra documentación](https://docs.astro.build) o únete a nuestro [servidor de Discord](https://astro.build/chat).

