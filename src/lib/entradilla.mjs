/**
 * La entradilla de un artículo que vende un tour (07/12/2026).
 *
 * ── Para qué existe ──────────────────────────────────────────────────────
 * Los posts y las guías abren con la respuesta en negrita: es lo que citan
 * Google y los asistentes de IA. La tarjeta de reserva tiene que ir JUSTO
 * después de esa respuesta, no antes (taparía lo que el lector vino a buscar)
 * ni al final (no la vería nadie). Pero el cuerpo del Markdown se pinta entero
 * con `<Content />`, y en un `.md` no hay forma de meter un componente de
 * Astro a mitad de camino.
 *
 * Este plugin de Sätteri (el procesador de Markdown de Astro 7) separa ese
 * primer párrafo: si el frontmatter declara `tour` y el documento empieza por
 * un párrafo, lo quita del cuerpo y lo deja como HTML en
 * `frontmatter.entradilla`. La plantilla lo recoge de `remarkPluginFrontmatter`
 * (`render(entry)`), lo pinta, pone la tarjeta debajo y después `<Content />`.
 * La tarjeta sigue siendo un componente de Astro que lee los precios en cada
 * build: nada de precios congelados en la caché del contenido.
 *
 * Si el documento no empieza por un párrafo (un título, una imagen), no se
 * toca nada y la plantilla pone la tarjeta antes del cuerpo.
 *
 * ⚠️ El primer párrafo se serializa aquí a mano: Astro 7 no trae
 * `hast-util-to-html` como dependencia propia (llega de rebote, por Shiki).
 * Una entradilla solo lleva texto, negrita, cursiva, enlaces y código, así que
 * basta con esto; si un día lleva otra cosa, sale igual de bien.
 */

const VACIOS = new Set(['br', 'hr', 'img', 'wbr']);

const escTexto = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

/** `className` → `class`, `ariaLabel` → `aria-label`, `dataGtm` → `data-gtm`. */
const nombreAttr = (k) =>
  k === 'className' ? 'class' : k === 'htmlFor' ? 'for' : k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

function aHtml(nodo) {
  if (nodo.type === 'text') return escTexto(nodo.value);
  if (nodo.type === 'raw') return nodo.value;
  if (nodo.type !== 'element') return '';
  const attrs = Object.entries(nodo.properties ?? {})
    .filter(([, v]) => v !== null && v !== undefined && v !== false)
    .map(([k, v]) => (v === true ? ` ${nombreAttr(k)}` : ` ${nombreAttr(k)}="${escAttr(Array.isArray(v) ? v.join(' ') : v)}"`))
    .join('');
  if (VACIOS.has(nodo.tagName)) return `<${nodo.tagName}${attrs}>`;
  return `<${nodo.tagName}${attrs}>${(nodo.children ?? []).map(aHtml).join('')}</${nodo.tagName}>`;
}

/** ¿Lleva el párrafo una imagen? Entonces no es una entradilla de texto: se deja. */
const llevaImagen = (nodo) =>
  nodo.type === 'element' && (nodo.tagName === 'img' || (nodo.children ?? []).some(llevaImagen));

export const entradillaArticulo = {
  name: 'entradilla-articulo',
  before(root, ctx) {
    const frontmatter = ctx.data?.astro?.frontmatter;
    if (!frontmatter?.tour) return;
    const primero = root.children.find((n) => n.type === 'element');
    if (!primero || primero.tagName !== 'p' || llevaImagen(primero)) return;
    frontmatter.entradilla = aHtml(primero);
    ctx.removeNode(primero);
  },
};
