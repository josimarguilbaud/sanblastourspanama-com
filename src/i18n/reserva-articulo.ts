/**
 * El texto del bloque de reserva de los posts y las guías (07/12/2026),
 * escrito A MANO en los cinco idiomas: es texto de interfaz muy visible y no
 * pasa por DeepL (regla 8 de las trampas de i18n del proyecto).
 *
 * Sin cifras en las frases: los marcadores (`{precio}`, `{monto}`, `{tarjeta}`)
 * los rellena `src/lib/reserva-articulo.ts` con lo que diga `src/lib/precios.ts`.
 * Los nombres y la línea de cada tour de un día salen de `portada.ts`, para que
 * la tarjeta del artículo y la de la portada digan lo mismo del mismo tour.
 *
 * El alemán va de «Sie», como los artículos en los que se pinta.
 */
import type { Locale } from './ui';

export interface TextoReservaArticulo {
  /** La línea pequeña sobre el nombre del tour. */
  kicker: string;
  /** «desde {precio} por persona», para un tour de un día. */
  desdeDia: string;
  /** Lo que se paga hoy en un tour de un día; `{monto}` va en negrita. */
  hoyDia: string;
  restoDia: string;
  estadia: {
    nombre: string;
    linea: string;
    desde: string;
    /** `{monto}` es el porcentaje del abono, ya escrito como se escribe en el idioma. */
    hoy: string;
    resto: string;
  };
  boton: string;
  verTour: string;
  verEstadias: string;
  /** Título del widget al final; `{nombre}` es el del tour. */
  widgetTitulo: string;
  widgetNotaDia: string;
  widgetNotaEstadia: string;
  preguntas: string;
  whatsapp: string;
  /** Mensaje de WhatsApp precargado; `{nombre}` es el del tour. */
  waMensaje: string;
  barraDesde: string;
  barraReservar: string;
}

export const textoReservaArticulo: Record<Locale, TextoReservaArticulo> = {
  en: {
    kicker: 'Go and see it',
    desdeDia: 'from {precio} per person',
    hoyDia: 'Hold your spot today with {monto} per adult',
    restoDia: 'That is the deposit with the {tarjeta}% card fee inside. The rest is paid on tour day.',
    estadia: {
      nombre: 'Overnight stay on an island',
      linea: 'The boat, your meals and the next-morning island tour are included; you pick the cabin when you book.',
      desde: 'from {precio} per person, per night',
      hoy: 'Hold your dates today with a {monto} deposit',
      resto: 'The {tarjeta}% card fee applies to the deposit. The rest is paid on the day of the trip.',
    },
    boton: 'Choose your date',
    verTour: 'What the tour includes',
    verEstadias: 'Compare the five cabins',
    widgetTitulo: 'Book online: {nombre}',
    widgetNotaDia: 'Choose your date and travellers, check availability and pay the deposit by card. Pickup at your Panama City hotel from 5:00 AM.',
    widgetNotaEstadia: 'Choose your dates and pay the deposit by card. You pick the cabin type inside the booking form.',
    preguntas: 'Questions before you book?',
    whatsapp: 'Ask us on WhatsApp',
    waMensaje: 'Hi! I have a question before booking: {nombre}.',
    barraDesde: 'from',
    barraReservar: 'Book',
  },
  es: {
    kicker: 'Ve a verlo',
    desdeDia: 'desde {precio} por persona',
    hoyDia: 'Hoy apartas tu cupo con {monto} por adulto',
    restoDia: 'Es el abono con el {tarjeta} % de la tarjeta incluido. El resto se paga el día del tour.',
    estadia: {
      nombre: 'Estadía en una isla',
      linea: 'La lancha, las comidas y el tour de islas de la mañana siguiente van incluidos; la cabaña la eliges al reservar.',
      desde: 'desde {precio} por persona y noche',
      hoy: 'Hoy apartas tus fechas con un abono del {monto}',
      resto: 'Al abono se le suma el {tarjeta} % de la tarjeta. El resto se paga el día del viaje.',
    },
    boton: 'Elige tu fecha',
    verTour: 'Qué incluye el tour',
    verEstadias: 'Compara las cinco cabañas',
    widgetTitulo: 'Reserva en línea: {nombre}',
    widgetNotaDia: 'Elige fecha y viajeros, mira la disponibilidad y paga el abono con tarjeta. Te recogemos en tu hotel de Ciudad de Panamá desde las 5:00 AM.',
    widgetNotaEstadia: 'Elige tus fechas y paga el abono con tarjeta. El tipo de cabaña se elige dentro del formulario.',
    preguntas: '¿Dudas antes de reservar?',
    whatsapp: 'Pregúntanos por WhatsApp',
    waMensaje: '¡Hola! Tengo una pregunta antes de reservar: {nombre}.',
    barraDesde: 'desde',
    barraReservar: 'Reservar',
  },
  de: {
    kicker: 'Selbst erleben',
    desdeDia: 'ab {precio} pro Person',
    hoyDia: 'Heute sichern Sie Ihren Platz mit {monto} pro Erwachsenem',
    restoDia: 'Das ist die Anzahlung inklusive {tarjeta} % Kartengebühr. Der Rest wird am Tourtag bezahlt.',
    estadia: {
      nombre: 'Übernachtung auf einer Insel',
      linea: 'Boot, Mahlzeiten und die Inseltour am nächsten Morgen sind inklusive; die Hütte wählen Sie bei der Buchung.',
      desde: 'ab {precio} pro Person und Nacht',
      hoy: 'Heute sichern Sie Ihre Daten mit {monto} Anzahlung',
      resto: 'Auf die Anzahlung kommen {tarjeta} % Kartengebühr. Der Rest wird am Reisetag bezahlt.',
    },
    boton: 'Datum wählen',
    verTour: 'Was die Tour umfasst',
    verEstadias: 'Die fünf Hütten vergleichen',
    widgetTitulo: 'Online buchen: {nombre}',
    widgetNotaDia: 'Datum und Reisende wählen, Verfügbarkeit prüfen und die Anzahlung per Karte zahlen. Abholung an Ihrem Hotel in Panama-Stadt ab 5:00 Uhr.',
    widgetNotaEstadia: 'Daten wählen und die Anzahlung per Karte zahlen. Die Hüttenart wählen Sie im Buchungsformular.',
    preguntas: 'Fragen vor der Buchung?',
    whatsapp: 'Schreiben Sie uns auf WhatsApp',
    waMensaje: 'Hallo! Ich habe eine Frage vor der Buchung: {nombre}.',
    barraDesde: 'ab',
    barraReservar: 'Buchen',
  },
  fr: {
    kicker: 'Allez-y voir',
    desdeDia: 'à partir de {precio} par personne',
    hoyDia: 'Aujourd’hui, vous bloquez votre place avec {monto} par adulte',
    restoDia: 'C’est l’acompte, frais de carte de {tarjeta} % compris. Le reste se règle le jour de l’excursion.',
    estadia: {
      nombre: 'Nuit sur une île',
      linea: 'Le bateau, les repas et le tour des îles du lendemain matin sont compris ; vous choisissez la cabane en réservant.',
      desde: 'à partir de {precio} par personne et par nuit',
      hoy: 'Aujourd’hui, vous bloquez vos dates avec un acompte de {monto}',
      resto: 'Les frais de carte de {tarjeta} % s’ajoutent à l’acompte. Le reste se règle le jour du voyage.',
    },
    boton: 'Choisir la date',
    verTour: 'Ce que comprend l’excursion',
    verEstadias: 'Comparer les cinq cabanes',
    widgetTitulo: 'Réserver en ligne : {nombre}',
    widgetNotaDia: 'Choisissez la date et les voyageurs, vérifiez les disponibilités et réglez l’acompte par carte. Prise en charge à votre hôtel de Panama City dès 5h00.',
    widgetNotaEstadia: 'Choisissez vos dates et réglez l’acompte par carte. Le type de cabane se choisit dans le formulaire.',
    preguntas: 'Une question avant de réserver ?',
    whatsapp: 'Écrivez-nous sur WhatsApp',
    waMensaje: 'Bonjour ! J’ai une question avant de réserver : {nombre}.',
    barraDesde: 'dès',
    barraReservar: 'Réserver',
  },
  'pt-br': {
    kicker: 'Vá ver de perto',
    desdeDia: 'a partir de {precio} por pessoa',
    hoyDia: 'Hoje você garante sua vaga com {monto} por adulto',
    restoDia: 'É o sinal, já com a taxa de {tarjeta}% do cartão. O resto se paga no dia do passeio.',
    estadia: {
      nombre: 'Estadia numa ilha',
      linea: 'A lancha, as refeições e o passeio pelas ilhas na manhã seguinte estão incluídos; a cabana você escolhe ao reservar.',
      desde: 'a partir de {precio} por pessoa, por noite',
      hoy: 'Hoje você garante suas datas com um sinal de {monto}',
      resto: 'Sobre o sinal incide a taxa de {tarjeta}% do cartão. O resto se paga no dia da viagem.',
    },
    boton: 'Escolha a data',
    verTour: 'O que o passeio inclui',
    verEstadias: 'Compare as cinco cabanas',
    widgetTitulo: 'Reserve on-line: {nombre}',
    widgetNotaDia: 'Escolha a data e os viajantes, veja a disponibilidade e pague o sinal no cartão. Buscamos você no hotel na Cidade do Panamá a partir das 5h00.',
    widgetNotaEstadia: 'Escolha as datas e pague o sinal no cartão. O tipo de cabana você escolhe dentro do formulário.',
    preguntas: 'Dúvidas antes de reservar?',
    whatsapp: 'Pergunte pelo WhatsApp',
    waMensaje: 'Olá! Tenho uma pergunta antes de reservar: {nombre}.',
    barraDesde: 'a partir de',
    barraReservar: 'Reservar',
  },
};
