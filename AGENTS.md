
## Idioma y nomenclatura

- La comunicación debe realizarse siempre en español.
- Los comentarios nuevos o modificados en los archivos deben escribirse en español.
- Los nombres técnicos deben mantenerse en inglés, incluidos nombres de variables, funciones, componentes, clases, archivos y demás identificadores de código.

## Stack y configuración

- Aplicación web estática basada en **Astro 7**, TypeScript en modo estricto y Tailwind CSS 4.
- El despliegue usa el adaptador de Vercel (`@astrojs/vercel`).
- Las integraciones de Astro configuradas son MDX y sitemap; la configuración principal está en `astro.config.mjs`.
- Usa el alias `@/` para las importaciones internas desde `src/`.
- El proyecto requiere Node.js `>=22.23.4`.

## Desarrollo

Al iniciar el servidor de desarrollo, usa el modo en segundo plano:

```
astro dev --background
```

Administra el servidor en segundo plano con `astro dev stop`, `astro dev status` y `astro dev logs`.

## Documentación

Documentación completa: https://docs.astro.build

Consulta estas guías antes de trabajar en tareas relacionadas:

- [Añadir páginas, rutas dinámicas o middleware](https://docs.astro.build/en/guides/routing/)
- [Trabajar con componentes de Astro](https://docs.astro.build/en/basics/astro-components/)
- [Usar React, Vue, Svelte u otros componentes de frameworks](https://docs.astro.build/en/guides/framework-components/)
- [Añadir o administrar contenido](https://docs.astro.build/en/guides/content-collections/)
- [Añadir estilos o usar Tailwind](https://docs.astro.build/en/guides/styling/)
- [Compatibilidad con varios idiomas](https://docs.astro.build/en/guides/internationalization/)
