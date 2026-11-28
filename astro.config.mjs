import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// El sitio vive en el dominio propio parlaibero.es, en la raíz. En el despliegue, SITE_URL y BASE_PATH llegan
// de la configuración real de Pages (deploy.yml); estos son los valores por defecto para la vista previa y los PR.
// Ningún enlace interno lleva la ruta escrita a mano (src/lib/rutas.ts).
const SITE = process.env.SITE_URL ?? 'https://parlaibero.es';
const BASE = process.env.BASE_PATH || '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  integrations: [
    sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en', pt: 'pt-BR' } } }),
  ],
});
