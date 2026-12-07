/**
 * Lo que pinta el bloque de reserva de un post o una guía (07/12/2026): la
 * tarjeta de arriba, el widget del final y la barra del móvil.
 *
 * Las cifras salen de `precios.ts` y los textos de `i18n/reserva-articulo.ts`
 * (y de `i18n/portada.ts` para el nombre y la línea de cada tour de un día,
 * para que el mismo tour se llame igual en la portada y en el artículo).
 *
 * ⚠️ Lanza si la clave no es reservable: `scripts/verificar-tour-articulos.mjs`
 * ya lo para en el `prebuild`, y esto es la segunda red por si alguien compila
 * sin él. Una página con la tarjeta de un tour que no se vende es peor que un
 * build roto.
 */
import { TOURS_DIA, CABANAS, RANGO_NOCHE, ABONO_ESTADIA_PCT, RECARGO_TARJETA_PCT } from './precios';
import { claveDeReserva } from './reservas';
import { portada, dinero, rellenar } from '../i18n/portada';
import { textoReservaArticulo } from '../i18n/reserva-articulo';
import { localizedPath, type Locale } from '../i18n/ui';
import { TOURS_PORTADA, hoyPorAdulto } from '../components/home/datos';

export interface ReservaArticulo {
  /** El `tour_key` que se pasa a `<sanblas-reserva>`. */
  clave: string;
  /** El slug de la ficha cuya foto pinta la tarjeta. */
  slugFoto: string;
  nombre: string;
  linea: string;
  /** «desde $114 por persona», ya relleno. */
  desde: string;
  /** El precio a secas, para la barra del móvil. */
  precio: string;
  /** La frase de lo que se paga hoy, partida alrededor del monto (que va en negrita). */
  hoyAntes: string;
  hoyMonto: string;
  hoyDespues: string;
  resto: string;
  enlace: { href: string; texto: string };
  widgetTitulo: string;
  widgetNota: string;
}

/** Porcentaje escrito como se escribe en cada idioma: «50%» en inglés y portugués, «50 %» en el resto. */
const porcentaje = (n: number, lang: Locale) => (lang === 'en' || lang === 'pt-br' ? `${n}%` : `${n} %`);

function partir(frase: string, monto: string) {
  const [antes, despues = ''] = frase.split('{monto}');
  return { hoyAntes: antes, hoyMonto: monto, hoyDespues: despues };
}

export function reservaArticulo(tour: string, lang: Locale): ReservaArticulo {
  const clave = claveDeReserva({ tourKey: tour });
  if (!clave) {
    throw new Error(`reservaArticulo: «${tour}» no se reserva en línea en esta web (ver scripts/verificar-tour-articulos.mjs)`);
  }
  const tx = textoReservaArticulo[lang];
  const tarjeta = { tarjeta: RECARGO_TARJETA_PCT };

  if (clave === 'overnight_stay') {
    const precio = dinero(RANGO_NOCHE.desde, lang);
    const nombre = tx.estadia.nombre;
    const slugFoto = CABANAS.find((c) => c.clave === 'cabana-privada-clasica')?.slug ?? CABANAS[0].slug;
    return {
      clave,
      slugFoto,
      nombre,
      linea: tx.estadia.linea,
      desde: rellenar(tx.estadia.desde, { precio }),
      precio,
      ...partir(tx.estadia.hoy, porcentaje(ABONO_ESTADIA_PCT, lang)),
      resto: rellenar(tx.estadia.resto, tarjeta),
      enlace: { href: localizedPath(lang, '/tours'), texto: tx.verEstadias },
      widgetTitulo: rellenar(tx.widgetTitulo, { nombre }),
      widgetNota: tx.widgetNotaEstadia,
    };
  }

  const dia = TOURS_DIA.find((t) => t.tourKey === clave);
  const enPortada = TOURS_PORTADA.find((t) => t.tourKey === clave);
  if (!dia || !enPortada) {
    throw new Error(`reservaArticulo: ${clave} no está en TOURS_DIA (precios.ts) o en TOURS_PORTADA (home/datos.ts)`);
  }
  const { nombre, linea } = portada[lang].tours[enPortada.clave];
  const precio = dinero(dia.adulto, lang);
  return {
    clave,
    slugFoto: dia.slug,
    nombre,
    linea,
    desde: rellenar(tx.desdeDia, { precio }),
    precio,
    ...partir(tx.hoyDia, dinero(hoyPorAdulto(dia.abono), lang, true)),
    resto: rellenar(tx.restoDia, tarjeta),
    enlace: { href: localizedPath(lang, `/tours/${dia.slug}`), texto: tx.verTour },
    widgetTitulo: rellenar(tx.widgetTitulo, { nombre }),
    widgetNota: tx.widgetNotaDia,
  };
}
