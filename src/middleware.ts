import type { MiddlewareHandler } from 'astro';

export const onRequest: MiddlewareHandler = (context, next) => {
  // Ejecuta lógica común por solicitud y comparte datos con páginas y endpoints mediante locals.
  return next();
};
