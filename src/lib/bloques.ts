/**
 * Dos maneras de pintar una unidad del copy que las páginas de «Herramientas» comparten.
 *  · `conCodigo`: unidades con un bloque de código. El <pre> se desplaza en horizontal, así que recibe el foco del
 *    teclado y lleva rol y nombre, como los fragmentos de «Usar los datos».
 *  · `conBotones`: unidades que acaban en [enlaces]: el texto por un lado y los enlaces, con forma de botón, por otro.
 */
import { tBloques, tEnlaces } from './i18n';
import { remata } from './remata';
import type { Lang } from './idiomas';

export const conCodigo = (lang: Lang, clave: string) =>
  tBloques(lang, clave).replace(/<pre><code class="language-(\w+)">/g, '<pre tabindex="0" role="region" aria-label="$1"><code class="language-$1">');

export function conBotones(lang: Lang, clave: string, destinos: string[], clase = 'boton secundario'): { texto: string; botones: string } {
  const html = remata(tEnlaces(lang, clave, destinos));
  const i = html.indexOf('<a ');
  const resto = i < 0 ? '' : html.slice(i);
  if (i < 0 || resto.replace(/<a [^>]*>[\s\S]*?<\/a>/g, '').trim() !== '') return { texto: html, botones: '' };
  return { texto: html.slice(0, i).trim(), botones: resto.replace(/<a /g, `<a class="${clase}" `) };
}
