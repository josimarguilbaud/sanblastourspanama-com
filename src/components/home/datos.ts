/**
 * Los datos que la portada calcula, en un solo sitio: los usan el componente
 * (`HomeGuia.astro`) y las cinco páginas índice (para el `FAQPage`, que tiene
 * que declarar EXACTAMENTE las preguntas que se pintan).
 */
import {
  TOURS_DIA,
  HOLANDESES_PRIVADO,
  IMPUESTO_COMARCA,
  RECARGO_TARJETA_PCT,
} from '../../lib/precios';
import { portada, dinero, rellenar, type ClaveTour } from '../../i18n/portada';
import type { Locale } from '../../i18n/ui';

/** Qué tour de esta web es cada clave del texto. El orden es el de la tarjeta. */
export const TOURS_PORTADA: { clave: ClaveTour; tourKey: string }[] = [
  { clave: 'clasico', tourKey: 'day_tour_basico' },
  { clave: 'vip', tourKey: 'day_tour_vip' },
  { clave: 'diablo', tourKey: 'day_tour_isla_diablo' },
];

export function tourDe(tourKey: string) {
  const t = TOURS_DIA.find((x) => x.tourKey === tourKey);
  if (!t) throw new Error(`portada: ${tourKey} ya no está en TOURS_DIA (src/lib/precios.ts)`);
  return t;
}

/** Lo que se cobra HOY por adulto: el abono con el recargo de tarjeta dentro.
 *  Es la cifra que verá en el paso de pago, así que es la única que se enseña. */
export function hoyPorAdulto(abono: number): number {
  return Math.round(abono * (100 + RECARGO_TARJETA_PCT)) / 100;
}

export function esHolandesesPrivado(tourKey: string): boolean {
  return tourKey === HOLANDESES_PRIVADO.tourKey;
}

/** Las preguntas de la portada con las cifras ya puestas. */
export function preguntasPortada(lang: Locale) {
  const valores = {
    tarjeta: RECARGO_TARJETA_PCT,
    impExtranjero: dinero(IMPUESTO_COMARCA.extranjero, lang),
    impResidente: dinero(IMPUESTO_COMARCA.residente, lang),
  };
  return portada[lang].faq.items.map((p) => ({ q: rellenar(p.q, valores), a: rellenar(p.a, valores) }));
}

export function faqJsonLd(lang: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: preguntasPortada(lang).map((p) => ({
      '@type': 'Question',
      name: p.q,
      acceptedAnswer: { '@type': 'Answer', text: p.a },
    })),
  };
}
