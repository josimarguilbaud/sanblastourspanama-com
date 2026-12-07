/**
 * Guardián del campo `tour` de los posts y las guías (07/12/2026).
 *
 * Desde el 07/12/2026 cada post y cada guía puede declarar en su frontmatter
 * el tour que vende (`tour: day_tour_vip`). Con eso la plantilla pinta, sin
 * que el redactor escriba nada, una tarjeta de reserva arriba (nombre, «desde»
 * y lo que se paga hoy, leídos de `src/lib/precios.ts`), el widget real al
 * final y la barra fija de «Reservar» en el móvil.
 *
 * Un valor equivocado no daría un error visible: la plantilla no encontraría
 * el tour y la página saldría sin reserva, o —peor— con el widget de otro
 * producto. Por eso este guardián rompe el build si:
 *
 *   1. un `tour` no es una clave que esta web cobre en línea: tiene que estar
 *      en `TOURS_DIA` de `src/lib/precios.ts` (o ser `overnight_stay`, el
 *      producto de las estadías, si hay estadías en la colección `tours`) Y en
 *      `CLAVES_RESERVABLES` de `src/lib/reservas.ts`. La lista vive allí, no
 *      aquí: si un tour sale del catálogo, sale de los dos sitios a la vez.
 *      Cayos Holandeses (solo en lancha privada) y el Super VIP (desactivado)
 *      no pasan: se cotizan por WhatsApp y no tienen widget.
 *   2. las traducciones de una misma entrada no declaran el mismo tour: un
 *      artículo que en inglés vende el VIP y en alemán el Clásico es un error
 *      de copia, no una decisión.
 *
 * Lee el ORIGEN, como `verificar-contenido.mjs`, para fallar antes de compilar.
 *
 * Uso manual: node scripts/verificar-tour-articulos.mjs
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));
const SRC = join(AQUI, '..', 'src');
const CONTENIDO = join(SRC, 'content');
const IDIOMAS = ['en', 'es', 'de', 'fr', 'pt-br'];
const COLECCIONES = ['posts', 'guides'];

/* ── Las claves válidas ──────────────────────────────────────────────── */

const precios = readFileSync(join(SRC, 'lib', 'precios.ts'), 'utf8');
const bloqueDia = precios.match(/export const TOURS_DIA[\s\S]*?=\s*\[([\s\S]*?)\];/);
if (!bloqueDia) {
  console.error('✗ verificar-tour-articulos: no encuentro TOURS_DIA en src/lib/precios.ts');
  process.exit(1);
}
const deDia = [...bloqueDia[1].matchAll(/tourKey:\s*'([^']+)'/g)].map((m) => m[1]);

// Las estadías son UN producto del widget (`overnight_stay`) con las cabañas
// dentro; existe si la colección `tours` tiene alguna estadía.
const toursEn = join(CONTENIDO, 'tours', 'en');
const hayEstadias = existsSync(toursEn) && readdirSync(toursEn)
  .filter((f) => f.endsWith('.md'))
  .some((f) => /^category:\s*"?overnight"?\s*$/m.test(readFileSync(join(toursEn, f), 'utf8')));

const reservas = readFileSync(join(SRC, 'lib', 'reservas.ts'), 'utf8');
const bloqueRes = reservas.match(/CLAVES_RESERVABLES = new Set\(\[([\s\S]*?)\]\)/);
if (!bloqueRes) {
  console.error('✗ verificar-tour-articulos: no encuentro CLAVES_RESERVABLES en src/lib/reservas.ts');
  process.exit(1);
}
const reservables = new Set([...bloqueRes[1].matchAll(/'([^']+)'/g)].map((m) => m[1]));

const VALIDAS = new Set(
  [...deDia, ...(hayEstadias ? ['overnight_stay'] : [])].filter((k) => reservables.has(k)),
);

/* ── Lo que declara cada entrada ─────────────────────────────────────── */

const tourDe = (ruta) => {
  const bloque = readFileSync(ruta, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!bloque) return undefined;
  const m = bloque[1].match(/^tour:\s*["']?([^"'\s#]*)["']?\s*(?:#.*)?$/m);
  return m ? m[1] : undefined;
};

const fallos = [];
let conTour = 0;
let total = 0;

for (const col of COLECCIONES) {
  const base = join(CONTENIDO, col);
  if (!existsSync(join(base, 'en'))) continue;
  const slugs = readdirSync(join(base, 'en')).filter((f) => f.endsWith('.md'));

  for (const slug of slugs) {
    const porIdioma = {};
    for (const idi of IDIOMAS) {
      const ruta = join(base, idi, slug);
      if (!existsSync(ruta)) continue; // la ausencia la vigila verificar-contenido.mjs
      total += 1;
      const tour = tourDe(ruta);
      porIdioma[idi] = tour;
      if (tour === undefined) continue;
      conTour += 1;
      if (!VALIDAS.has(tour)) {
        fallos.push(`[${col} ${idi}] ${slug}: tour «${tour}» no es una clave que esta web cobre en línea`);
      }
    }
    const distintos = new Set(Object.values(porIdioma));
    if (distintos.size > 1) {
      const detalle = Object.entries(porIdioma).map(([i, t]) => `${i}=${t ?? '(ninguno)'}`).join(', ');
      fallos.push(`[${col}] ${slug}: sus idiomas declaran tours distintos (${detalle})`);
    }
  }
}

if (fallos.length) {
  console.error(`\n✗ ${fallos.length} problema(s) con el campo \`tour\` de posts y guías:\n`);
  for (const f of fallos.slice(0, 25)) console.error(`    ${f}`);
  if (fallos.length > 25) console.error(`    ... y ${fallos.length - 25} más.`);
  console.error('');
  console.error(`  Claves válidas hoy: ${[...VALIDAS].join(', ')}.`);
  console.error('  Salen de TOURS_DIA (src/lib/precios.ts) + overnight_stay, filtradas por');
  console.error('  CLAVES_RESERVABLES (src/lib/reservas.ts). Es el `tour_key` del motor de');
  console.error('  reservas, NO el slug de la ficha (day_tour_vip, no vip-day-tour).');
  console.error('  Las cinco traducciones de una entrada declaran el mismo tour.\n');
  process.exit(1);
}

console.log(`✓ Tour de los artículos: ${conTour} de ${total} posts y guías venden un tour válido (${[...VALIDAS].join(', ')}).`);
