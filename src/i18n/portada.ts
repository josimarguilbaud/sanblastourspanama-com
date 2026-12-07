/**
 * El texto de la portada (Lagoon Atlas, 06/12/2026), escrito A MANO en los
 * cinco idiomas. Nada de esto pasa por DeepL: es el texto más visible del sitio
 * (ver la regla 8 de las trampas de i18n del proyecto).
 *
 * ── Ninguna cifra en la prosa ─────────────────────────────────────────────
 * Las frases llevan marcadores (`{precio}`, `{monto}`, `{n}`…) y la portada los
 * rellena con lo que diga `src/lib/precios.ts`, ya formateado por idioma con
 * `dinero()`. Un precio escrito dentro de una frase ya costó un fallo real en
 * este proyecto: envejece sin que nadie lo vea.
 *
 * ── Los nombres de lugar van en español en los cinco idiomas ─────────────
 * Igual que en las webs hermanas: nadie busca «Dutch Cays» ni «Île du Diable».
 * Solo se traduce lo que rodea al nombre.
 *
 * ── Lo que dice esta portada y por qué ────────────────────────────────────
 * Desde el 03/09/2026 los tours de un día y las estadías se reservan y se
 * pagan en línea en la página de cada tour. La portada vieja seguía diciendo
 * «reserva por WhatsApp con una persona real» (auditoría SEO del 06/12/2026),
 * y además contesta el bot, no una persona. WhatsApp queda para lo que se
 * cotiza: la lancha privada a Cayos Holandeses, grupos grandes y paquetes.
 */
import type { Locale } from './ui';

export type ClaveTour = 'clasico' | 'vip' | 'diablo';

interface Pregunta { q: string; a: string }

export interface TextoPortada {
  hero: {
    kicker: string;
    h1: string;
    /** Palabras del H1 que van en cursiva ocre. Tienen que estar dentro de `h1`. */
    acento: string;
    sub: string;
    verTours: string;
    whatsapp: string;
    waMsg: string;
  };
  tarjeta: {
    titulo: string;
    desde: string;
    elige: string;
    boton: string;
    hoy: string;
    resto: string;
    privado: string;
  };
  tours: Record<ClaveTour, { nombre: string; linea: string }>;
  confianza: { valoracion: string; recogida: string; almuerzo: string; guias: string; mar: string };
  dias: {
    kicker: string;
    h2: string;
    sub: string;
    porPersona: string;
    duracion: string;
    reservar: string;
    privadoNombre: string;
    privadoLinea: string;
    porLancha: string;
    privadoBoton: string;
  };
  atlas: {
    kicker: string;
    h2: string;
    sub: string;
    nota: string;
    puerto: string;
    tierra: string;
    toursAqui: string;
    desde: string;
    reservar: string;
    guia: string;
    soloPrivado: string;
    privadoBoton: string;
    sinTour: string;
    preguntar: string;
    habitada: string;
    deshabitada: string;
    elegir: string;
    leyendaTour: string;
    leyendaGuia: string;
    leyendaPuerto: string;
    rutaTitulo: string;
    ruta: [string, string][];
  };
  guia: { kicker: string; h2: string; sub: string; leer: string; todas: string; blog: string };
  estadias: {
    kicker: string;
    h2: string;
    sub: string;
    porNoche: string;
    overwater: string;
    privada: string;
    sencilla: string;
    ver: string;
    yates: string;
  };
  resenas: { titulo: string; subtitulo: string; todas: string };
  faq: { kicker: string; h2: string; todas: string; items: Pregunta[] };
  cierre: { h2: string; sub: string; reservar: string; whatsapp: string };
  barra: { desde: string; reservar: string };
}

/** El dinero como se escribe en cada idioma. Los precios son dólares. */
export function dinero(n: number, lang: string, decimales = false): string {
  const fijo = decimales ? n.toFixed(2) : String(Math.round(n));
  const miles = (s: string, sep: string) => s.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  const [ent, dec] = fijo.split('.');
  switch (lang) {
    case 'de':
      return `${miles(ent, '.')}${dec ? ',' + dec : ''} $`;
    case 'fr':
      return `${miles(ent, ' ')}${dec ? ',' + dec : ''} $`;
    case 'pt-br':
      return `US$ ${miles(ent, '.')}${dec ? ',' + dec : ''}`;
    default:
      return `$${miles(ent, ',')}${dec ? '.' + dec : ''}`;
  }
}

/** Sustituye `{clave}` por su valor. Un marcador desconocido se deja a la vista. */
export function rellenar(texto: string, valores: Record<string, string | number>): string {
  return texto.replace(/\{(\w+)\}/g, (todo, k) => (k in valores ? String(valores[k]) : todo));
}

export const portada: Record<Locale, TextoPortada> = {
  en: {
    hero: {
      kicker: 'The guide to Guna Yala · Panama',
      h1: 'The San Blas Islands, done right.',
      acento: 'done right.',
      sub: 'Day trips and island stays with Guna guides, hotel pickup in Panama City and lunch on the beach. Pick your day, book online, pay the rest on tour day.',
      verTours: 'Explore the islands',
      whatsapp: 'Ask on WhatsApp',
      waMsg: "Hi! I'm planning a trip to San Blas and have a question.",
    },
    tarjeta: {
      titulo: 'Day trip to San Blas',
      desde: 'from {precio} per person',
      elige: 'Choose your day',
      boton: 'See dates & book',
      hoy: 'Hold your spot today with {monto} per adult',
      resto: 'Deposit plus the 7% card fee. The rest is paid on tour day.',
      privado: 'Private boat or a group of 10+? Ask us on WhatsApp',
    },
    tours: {
      clasico: { nombre: 'Classic Day Tour', linea: 'Two islands and the Natural Pool, lunch on the beach.' },
      vip: { nombre: 'VIP Day Tour', linea: 'Isla Hierva, the Perro Chico wreck snorkel, the Natural Pool and a Guna community.' },
      diablo: { nombre: 'Isla Diablo Tour', linea: 'Isla Diablo, Isla Hierva, the starfish pool and a Guna village.' },
    },
    confianza: {
      valoracion: '{rating}/5 from {count}+ reviews',
      recogida: 'Hotel pickup from 5:00 AM',
      almuerzo: 'Lunch included',
      guias: 'Guna guides',
      mar: 'Free reschedule if the sea says no',
    },
    dias: {
      kicker: 'Day tours',
      h2: 'Pick your day',
      sub: 'Every day tour picks you up at your hotel in Panama City, crosses the jungle road to Cartí and takes you out by speedboat. You choose what happens on the water.',
      porPersona: 'per person',
      duracion: 'Full day · back 6:30–7:30 PM',
      reservar: 'See dates',
      privadoNombre: 'Cayos Holandeses, private boat',
      privadoLinea: 'The farthest, clearest reef in San Blas, on a boat that is only yours.',
      porLancha: 'per boat, up to {n} people',
      privadoBoton: 'Ask for the private boat',
    },
    atlas: {
      kicker: 'The island atlas',
      h2: 'Choose your island. We take you there.',
      sub: 'Tap an island to see what it is like, which tour stops there and what it costs. Every island also has its own full guide.',
      nota: 'Illustrative map, not to scale',
      puerto: 'Cartí port',
      tierra: 'Panama',
      toursAqui: 'Tours that can stop here',
      desde: 'from',
      reservar: 'Book a tour here',
      guia: 'Read the island guide',
      soloPrivado: 'Only by private boat',
      privadoBoton: 'See the private boat',
      sinTour: 'No fixed day tour stops here. Ask us and we will tell you the best way to get there.',
      preguntar: 'Ask on WhatsApp',
      habitada: 'Guna community lives here',
      deshabitada: 'Uninhabited cay',
      elegir: 'Choose an island',
      leyendaTour: 'Bookable tour',
      leyendaGuia: 'Island guide',
      leyendaPuerto: 'Every boat leaves from Cartí',
      rutaTitulo: "How the day goes",
      ruta: [["5:00 AM", "Pickup at your hotel in Panama City"], ["≈ 2.5 h", "4x4 over the jungle road to Cartí"], ["By boat", "Speedboat out to the islands"], ["6:30–7:30 PM", "Back at your hotel, islands and lunch done"]],
    },
    guia: {
      kicker: 'Plan it like a local',
      h2: 'The guide, chapter by chapter',
      sub: 'Written from the operator’s own briefing notes: the road, the weather, what to pack and how to visit Guna Yala with respect.',
      leer: 'Read the chapter',
      todas: 'All guides',
      blog: 'Fresh from the blog',
    },
    estadias: {
      kicker: 'Stay the night',
      h2: 'When the day trippers leave, the island is yours',
      sub: 'Sunset, a sky with no light pollution and a Guna dinner. Meals and the boat are included; you choose the bed.',
      porNoche: 'per person, per night',
      overwater: 'Overwater cabin',
      privada: 'Private beach cabin',
      sencilla: 'Camping or shared hostel',
      ver: 'See the stay',
      yates: 'Want the archipelago to yourselves? See private yacht charters',
    },
    resenas: {
      titulo: 'What travellers say',
      subtitulo: 'Twenty reviews from people who have already made the trip. No star ratings: we do not have a record of what each person scored.',
      todas: 'Read all twenty',
    },
    faq: {
      kicker: 'Before you book',
      h2: 'Straight answers',
      todas: 'See all questions',
      items: [
        {
          q: 'How do I book a San Blas tour?',
          a: 'Open the tour you want, choose your date and travellers, and pay the deposit online by card (it includes a {tarjeta}% card fee). The rest is paid on tour day. Private boats, large groups and custom packages are arranged on WhatsApp.',
        },
        {
          q: 'What time is pickup, and how long is the day?',
          a: 'Pickup runs from 5:00 to 5:45 AM at your accommodation in Panama City. The road to Cartí takes about two and a half hours each way, so door to door the day is around 14 hours.',
        },
        {
          q: 'What is the Guna Yala community tax?',
          a: 'An entry tax set by the Guna authorities: {impExtranjero} for foreigners and {impResidente} for residents, per person. It is not included in the tour price and is paid at the Guna Yala border, in cash or by card to the driver.',
        },
        {
          q: 'What happens if the sea is too rough to go?',
          a: 'If the trip is cancelled for weather or sea conditions, you get a free reschedule or a full refund.',
        },
        {
          q: 'Day tour or overnight stay?',
          a: 'Both include the boat, the islands and lunch. A stay adds the sunset, a truly dark night sky and a traditional Guna dinner, and spreads the long road over two days.',
        },
      ],
    },
    cierre: {
      h2: 'Your San Blas day starts at 5:00 AM.',
      sub: 'Pick a tour and a date tonight; the driver knocks tomorrow morning.',
      reservar: 'Book online',
      whatsapp: 'Ask on WhatsApp',
    },
    barra: { desde: 'from', reservar: 'Book' },
  },

  es: {
    hero: {
      kicker: 'La guía de Guna Yala · Panamá',
      h1: 'Las islas de San Blas, como deben vivirse.',
      acento: 'como deben vivirse.',
      sub: 'Tours de un día y estadías en las islas con guías Guna, recogida en tu hotel de Ciudad de Panamá y almuerzo en la playa. Eliges el día, reservas en línea y el resto lo pagas el día del tour.',
      verTours: 'Explorar las islas',
      whatsapp: 'Preguntar por WhatsApp',
      waMsg: '¡Hola! Estoy planeando un viaje a San Blas y tengo una pregunta.',
    },
    tarjeta: {
      titulo: 'Tour de un día a San Blas',
      desde: 'desde {precio} por persona',
      elige: 'Elige tu día',
      boton: 'Ver fechas y reservar',
      hoy: 'Hoy apartas tu cupo con {monto} por adulto',
      resto: 'Anticipo más el 7 % de tarjeta. El resto, el día del tour.',
      privado: '¿Lancha privada o grupo de 10 o más? Escríbenos por WhatsApp',
    },
    tours: {
      clasico: { nombre: 'Tour Clásico de un Día', linea: 'Dos islas y la Piscina Natural, con almuerzo en la playa.' },
      vip: { nombre: 'Tour VIP de un Día', linea: 'Isla Hierva, snorkel en el barco hundido de Perro Chico, la Piscina Natural y una comunidad Guna.' },
      diablo: { nombre: 'Tour a Isla Diablo', linea: 'Isla Diablo, Isla Hierva, la piscina de estrellas y una aldea Guna.' },
    },
    confianza: {
      valoracion: '{rating}/5 en más de {count} opiniones',
      recogida: 'Recogida en tu hotel desde las 5:00',
      almuerzo: 'Almuerzo incluido',
      guias: 'Guías Guna',
      mar: 'Si el mar no deja salir, reprogramas gratis',
    },
    dias: {
      kicker: 'Tours de un día',
      h2: 'Elige tu día',
      sub: 'Todos te recogen en tu hotel de Ciudad de Panamá, cruzan la carretera de la selva hasta Cartí y te llevan en lancha rápida. Lo que pasa en el agua lo eliges tú.',
      porPersona: 'por persona',
      duracion: 'Día completo · regreso 6:30–7:30 PM',
      reservar: 'Ver fechas',
      privadoNombre: 'Cayos Holandeses en lancha privada',
      privadoLinea: 'El arrecife más lejano y más claro de San Blas, en una lancha solo para ustedes.',
      porLancha: 'por lancha, hasta {n} personas',
      privadoBoton: 'Pedir la lancha privada',
    },
    atlas: {
      kicker: 'El atlas de las islas',
      h2: 'Elige tu isla. Nosotros te llevamos.',
      sub: 'Toca una isla para ver cómo es, qué tour para en ella y cuánto cuesta. Cada isla tiene además su guía completa.',
      nota: 'Mapa ilustrativo, sin escala',
      puerto: 'Puerto de Cartí',
      tierra: 'Panamá',
      toursAqui: 'Tours que pueden parar aquí',
      desde: 'desde',
      reservar: 'Reservar un tour aquí',
      guia: 'Leer la guía de la isla',
      soloPrivado: 'Solo en lancha privada',
      privadoBoton: 'Ver la lancha privada',
      sinTour: 'Ningún tour de un día para aquí de forma fija. Escríbenos y te decimos la mejor forma de llegar.',
      preguntar: 'Preguntar por WhatsApp',
      habitada: 'Aquí vive una comunidad Guna',
      deshabitada: 'Cayo deshabitado',
      elegir: 'Elige una isla',
      leyendaTour: 'Tour reservable',
      leyendaGuia: 'Guía de la isla',
      leyendaPuerto: 'Todas las lanchas salen de Cartí',
      rutaTitulo: "Así es el día",
      ruta: [["5:00 AM", "Recogida en tu hotel de Ciudad de Panamá"], ["≈ 2,5 h", "En 4x4 por la carretera de selva hasta Cartí"], ["En lancha", "Lancha rápida hasta las islas"], ["6:30–7:30 PM", "De vuelta en tu hotel, con islas y almuerzo"]],
    },
    guia: {
      kicker: 'Planéalo como un local',
      h2: 'La guía, capítulo a capítulo',
      sub: 'Escrita con las notas de briefing del propio operador: la carretera, el clima, qué llevar y cómo visitar Guna Yala con respeto.',
      leer: 'Leer el capítulo',
      todas: 'Todas las guías',
      blog: 'Lo último del blog',
    },
    estadias: {
      kicker: 'Quédate a dormir',
      h2: 'Cuando se van los del día, la isla es tuya',
      sub: 'El atardecer, un cielo sin contaminación lumínica y una cena Guna. Las comidas y la lancha van incluidas; tú eliges la cama.',
      porNoche: 'por persona y noche',
      overwater: 'Cabaña sobre el mar',
      privada: 'Cabaña privada en la playa',
      sencilla: 'Camping u hostal compartido',
      ver: 'Ver la estadía',
      yates: '¿El archipiélago solo para ustedes? Mira los veleros privados',
    },
    resenas: {
      titulo: 'Lo que dicen los viajeros',
      subtitulo: 'Veinte opiniones de gente que ya hizo el viaje. Sin estrellas: no consta qué puntuación puso cada quien.',
      todas: 'Leer las veinte',
    },
    faq: {
      kicker: 'Antes de reservar',
      h2: 'Respuestas directas',
      todas: 'Ver todas las preguntas',
      items: [
        {
          q: '¿Cómo reservo un tour a San Blas?',
          a: 'Abre el tour que quieras, elige la fecha y los viajeros, y paga el anticipo en línea con tarjeta (lleva un {tarjeta} % de cargo por tarjeta). El resto se paga el día del tour. Las lanchas privadas, los grupos grandes y los paquetes a medida se coordinan por WhatsApp.',
        },
        {
          q: '¿A qué hora es la recogida y cuánto dura el día?',
          a: 'La recogida es de 5:00 a 5:45 de la mañana en tu alojamiento de Ciudad de Panamá. La carretera a Cartí lleva unas dos horas y media por trayecto, así que de puerta a puerta el día dura unas 14 horas.',
        },
        {
          q: '¿Qué es el impuesto de la comarca Guna Yala?',
          a: 'Un impuesto de entrada que fijan las autoridades Guna: {impExtranjero} para extranjeros y {impResidente} para residentes, por persona. No va incluido en el precio del tour y se paga en la frontera de Guna Yala, en efectivo o con tarjeta al conductor.',
        },
        {
          q: '¿Qué pasa si el mar no deja salir?',
          a: 'Si el viaje se cancela por clima o por el estado del mar, tienes reprogramación sin costo o reembolso completo.',
        },
        {
          q: '¿Tour de un día o quedarse a dormir?',
          a: 'Los dos incluyen la lancha, las islas y el almuerzo. Quedarse suma el atardecer, un cielo de noche de verdad oscuro y una cena Guna tradicional, y reparte la carretera larga en dos días.',
        },
      ],
    },
    cierre: {
      h2: 'Tu día en San Blas empieza a las 5:00.',
      sub: 'Elige tour y fecha esta noche; el conductor toca a tu puerta mañana temprano.',
      reservar: 'Reservar en línea',
      whatsapp: 'Preguntar por WhatsApp',
    },
    barra: { desde: 'desde', reservar: 'Reservar' },
  },

  de: {
    hero: {
      kicker: 'Der Guide für Guna Yala · Panama',
      h1: 'Die San-Blas-Inseln, richtig erlebt.',
      acento: 'richtig erlebt.',
      sub: 'Tagestouren und Inselnächte mit Guna-Guides, Abholung am Hotel in Panama-Stadt und Mittagessen am Strand. Tag wählen, online buchen, den Rest am Tourtag zahlen.',
      verTours: 'Inseln entdecken',
      whatsapp: 'Per WhatsApp fragen',
      waMsg: 'Hallo! Ich plane eine Reise nach San Blas und habe eine Frage.',
    },
    tarjeta: {
      titulo: 'Tagestour nach San Blas',
      desde: 'ab {precio} pro Person',
      elige: 'Wähle deinen Tag',
      boton: 'Termine sehen & buchen',
      hoy: 'Heute sicherst du deinen Platz mit {monto} pro Erwachsenem',
      resto: 'Anzahlung plus 7 % Kartengebühr. Der Rest am Tourtag.',
      privado: 'Privatboot oder Gruppe ab 10? Schreib uns auf WhatsApp',
    },
    tours: {
      clasico: { nombre: 'Klassische Tagestour', linea: 'Zwei Inseln und die Piscina Natural, Mittagessen am Strand.' },
      vip: { nombre: 'VIP-Tagestour', linea: 'Isla Hierva, Schnorcheln am Wrack von Perro Chico, der Naturpool und eine Guna-Gemeinde.' },
      diablo: { nombre: 'Tour nach Isla Diablo', linea: 'Isla Diablo, Isla Hierva, der Seesternpool und ein Guna-Dorf.' },
    },
    confianza: {
      valoracion: '{rating}/5 aus über {count} Bewertungen',
      recogida: 'Abholung am Hotel ab 5:00 Uhr',
      almuerzo: 'Mittagessen inklusive',
      guias: 'Guna-Guides',
      mar: 'Kostenlos umbuchen, wenn das Meer nein sagt',
    },
    dias: {
      kicker: 'Tagestouren',
      h2: 'Wähle deinen Tag',
      sub: 'Jede Tagestour holt dich am Hotel in Panama-Stadt ab, fährt über die Dschungelstraße nach Cartí und bringt dich per Schnellboot hinaus. Was auf dem Wasser passiert, entscheidest du.',
      porPersona: 'pro Person',
      duracion: 'Ganzer Tag · zurück 18:30–19:30 Uhr',
      reservar: 'Termine sehen',
      privadoNombre: 'Cayos Holandeses im Privatboot',
      privadoLinea: 'Das entlegenste, klarste Riff von San Blas, in einem Boot nur für euch.',
      porLancha: 'pro Boot, bis {n} Personen',
      privadoBoton: 'Privatboot anfragen',
    },
    atlas: {
      kicker: 'Der Insel-Atlas',
      h2: 'Wähle deine Insel. Wir bringen dich hin.',
      sub: 'Tippe auf eine Insel: wie sie ist, welche Tour dort hält und was sie kostet. Jede Insel hat außerdem ihren eigenen ausführlichen Guide.',
      nota: 'Illustrative Karte, nicht maßstabsgetreu',
      puerto: 'Hafen Cartí',
      tierra: 'Panama',
      toursAqui: 'Touren, die hier halten können',
      desde: 'ab',
      reservar: 'Tour hierher buchen',
      guia: 'Insel-Guide lesen',
      soloPrivado: 'Nur im Privatboot',
      privadoBoton: 'Zum Privatboot',
      sinTour: 'Hier hält keine Tagestour regulär. Schreib uns, und wir sagen dir, wie du am besten hinkommst.',
      preguntar: 'Per WhatsApp fragen',
      habitada: 'Hier lebt eine Guna-Gemeinde',
      deshabitada: 'Unbewohnte Insel',
      elegir: 'Insel wählen',
      leyendaTour: 'Buchbare Tour',
      leyendaGuia: 'Insel-Guide',
      leyendaPuerto: 'Alle Boote starten in Cartí',
      rutaTitulo: "So läuft der Tag",
      ruta: [["5:00 Uhr", "Abholung an Ihrem Hotel in Panama-Stadt"], ["≈ 2,5 Std.", "Im 4x4 über die Dschungelstraße nach Cartí"], ["Per Boot", "Mit dem Schnellboot zu den Inseln"], ["18:30–19:30 Uhr", "Zurück im Hotel, mit Inseln und Mittagessen"]],
    },
    guia: {
      kicker: 'Planen wie Einheimische',
      h2: 'Der Guide, Kapitel für Kapitel',
      sub: 'Geschrieben aus den Briefing-Notizen des Veranstalters: die Straße, das Wetter, was in den Koffer gehört und wie man Guna Yala respektvoll besucht.',
      leer: 'Kapitel lesen',
      todas: 'Alle Guides',
      blog: 'Neu im Blog',
    },
    estadias: {
      kicker: 'Über Nacht bleiben',
      h2: 'Wenn die Tagesgäste fahren, gehört die Insel dir',
      sub: 'Sonnenuntergang, ein Himmel ohne Lichtverschmutzung und ein Guna-Abendessen. Mahlzeiten und Boot sind inklusive, das Bett wählst du.',
      porNoche: 'pro Person und Nacht',
      overwater: 'Overwater-Hütte',
      privada: 'Private Strandhütte',
      sencilla: 'Camping oder Schlafsaal',
      ver: 'Zur Übernachtung',
      yates: 'Das Archipel ganz für euch? Private Segeltörns ansehen',
    },
    resenas: {
      titulo: 'Was Reisende sagen',
      subtitulo: 'Zwanzig Berichte von Menschen, die die Reise schon gemacht haben. Ohne Sterne: uns liegt nicht vor, welche Note jede Person vergeben hat.',
      todas: 'Alle zwanzig lesen',
    },
    faq: {
      kicker: 'Vor dem Buchen',
      h2: 'Klare Antworten',
      todas: 'Alle Fragen ansehen',
      items: [
        {
          q: 'Wie buche ich eine San-Blas-Tour?',
          a: 'Öffne die gewünschte Tour, wähle Datum und Reisende und zahle die Anzahlung online per Karte (inklusive {tarjeta} % Kartengebühr). Der Rest wird am Tourtag bezahlt. Privatboote, große Gruppen und individuelle Pakete laufen über WhatsApp.',
        },
        {
          q: 'Wann ist die Abholung, und wie lang ist der Tag?',
          a: 'Abgeholt wird zwischen 5:00 und 5:45 Uhr an deiner Unterkunft in Panama-Stadt. Die Straße nach Cartí dauert pro Strecke etwa zweieinhalb Stunden, von Tür zu Tür sind es also rund 14 Stunden.',
        },
        {
          q: 'Was ist die Gemeindesteuer von Guna Yala?',
          a: 'Eine Eintrittsgebühr der Guna-Behörden: {impExtranjero} für Ausländer und {impResidente} für Einwohner, pro Person. Sie ist nicht im Tourpreis enthalten und wird an der Grenze von Guna Yala bezahlt, bar oder mit Karte beim Fahrer.',
        },
        {
          q: 'Was passiert, wenn das Meer zu rau ist?',
          a: 'Wird die Fahrt wegen Wetter oder Seegang abgesagt, bekommst du eine kostenlose Umbuchung oder die volle Erstattung.',
        },
        {
          q: 'Tagestour oder Übernachtung?',
          a: 'Beides enthält Boot, Inseln und Mittagessen. Eine Übernachtung bringt dazu den Sonnenuntergang, einen wirklich dunklen Nachthimmel und ein traditionelles Guna-Abendessen, und die lange Straße verteilt sich auf zwei Tage.',
        },
      ],
    },
    cierre: {
      h2: 'Dein Tag in San Blas beginnt um 5:00 Uhr.',
      sub: 'Wähle heute Abend Tour und Datum; morgen früh klopft der Fahrer.',
      reservar: 'Online buchen',
      whatsapp: 'Per WhatsApp fragen',
    },
    barra: { desde: 'ab', reservar: 'Buchen' },
  },

  fr: {
    hero: {
      kicker: 'Le guide de Guna Yala · Panama',
      h1: 'Les îles San Blas, comme il se doit.',
      acento: 'comme il se doit.',
      sub: 'Excursions à la journée et nuits sur les îles avec des guides guna, prise en charge à votre hôtel de Panama et déjeuner sur la plage. Choisissez votre jour, réservez en ligne, payez le reste le jour de l’excursion.',
      verTours: 'Explorer les îles',
      whatsapp: 'Demander sur WhatsApp',
      waMsg: 'Bonjour ! Je prépare un voyage à San Blas et j’ai une question.',
    },
    tarjeta: {
      titulo: 'Journée à San Blas',
      desde: 'à partir de {precio} par personne',
      elige: 'Choisissez votre journée',
      boton: 'Voir les dates et réserver',
      hoy: 'Aujourd’hui, vous bloquez votre place avec {monto} par adulte',
      resto: 'Acompte plus 7 % de frais de carte. Le reste le jour de l’excursion.',
      privado: 'Bateau privé ou groupe de 10 et plus ? Écrivez-nous sur WhatsApp',
    },
    tours: {
      clasico: { nombre: 'Excursion classique d’une journée', linea: 'Deux îles et la Piscina Natural, déjeuner sur la plage.' },
      vip: { nombre: 'Excursion VIP d’une journée', linea: 'Isla Hierva, snorkeling sur l’épave de Perro Chico, la Piscine Naturelle et une communauté guna.' },
      diablo: { nombre: 'Excursion à Isla Diablo', linea: 'Isla Diablo, Isla Hierva, la piscine aux étoiles de mer et un village guna.' },
    },
    confianza: {
      valoracion: '{rating}/5 sur plus de {count} avis',
      recogida: 'Prise en charge à l’hôtel dès 5 h',
      almuerzo: 'Déjeuner inclus',
      guias: 'Guides guna',
      mar: 'Report gratuit si la mer ne le permet pas',
    },
    dias: {
      kicker: 'Excursions à la journée',
      h2: 'Choisissez votre journée',
      sub: 'Chaque excursion vient vous chercher à votre hôtel de Panama, traverse la route de la jungle jusqu’à Cartí et vous emmène en bateau rapide. Ce qui se passe sur l’eau, c’est vous qui choisissez.',
      porPersona: 'par personne',
      duracion: 'Journée complète · retour 18h30–19h30',
      reservar: 'Voir les dates',
      privadoNombre: 'Cayos Holandeses en bateau privé',
      privadoLinea: 'Le récif le plus lointain et le plus clair de San Blas, sur un bateau rien que pour vous.',
      porLancha: 'par bateau, jusqu’à {n} personnes',
      privadoBoton: 'Demander le bateau privé',
    },
    atlas: {
      kicker: 'L’atlas des îles',
      h2: 'Choisissez votre île. On vous y emmène.',
      sub: 'Touchez une île pour voir à quoi elle ressemble, quelle excursion s’y arrête et combien elle coûte. Chaque île a aussi son guide complet.',
      nota: 'Carte illustrative, pas à l’échelle',
      puerto: 'Port de Cartí',
      tierra: 'Panama',
      toursAqui: 'Excursions qui peuvent s’arrêter ici',
      desde: 'à partir de',
      reservar: 'Réserver une excursion ici',
      guia: 'Lire le guide de l’île',
      soloPrivado: 'Uniquement en bateau privé',
      privadoBoton: 'Voir le bateau privé',
      sinTour: 'Aucune excursion à la journée ne s’y arrête de façon fixe. Écrivez-nous et nous vous dirons comment y aller.',
      preguntar: 'Demander sur WhatsApp',
      habitada: 'Une communauté guna vit ici',
      deshabitada: 'Îlot inhabité',
      elegir: 'Choisissez une île',
      leyendaTour: 'Excursion réservable',
      leyendaGuia: 'Guide de l’île',
      leyendaPuerto: 'Tous les bateaux partent de Cartí',
      rutaTitulo: "Le déroulé de la journée",
      ruta: [["5h00", "Prise en charge à votre hôtel à Panama City"], ["≈ 2h30", "En 4x4 par la route de la jungle jusqu’à Cartí"], ["En bateau", "Hors-bord jusqu’aux îles"], ["18h30–19h30", "Retour à l’hôtel, îles et déjeuner compris"]],
    },
    guia: {
      kicker: 'Préparez-le comme un local',
      h2: 'Le guide, chapitre par chapitre',
      sub: 'Écrit à partir des notes de briefing de l’opérateur : la route, la météo, quoi emporter et comment visiter Guna Yala avec respect.',
      leer: 'Lire le chapitre',
      todas: 'Tous les guides',
      blog: 'Nouveau sur le blog',
    },
    estadias: {
      kicker: 'Rester la nuit',
      h2: 'Quand les visiteurs du jour repartent, l’île est à vous',
      sub: 'Le coucher de soleil, un ciel sans pollution lumineuse et un dîner guna. Repas et bateau inclus ; vous choisissez le lit.',
      porNoche: 'par personne et par nuit',
      overwater: 'Cabane sur l’eau',
      privada: 'Cabane privée sur la plage',
      sencilla: 'Camping ou dortoir partagé',
      ver: 'Voir le séjour',
      yates: 'L’archipel rien que pour vous ? Voir les voiliers privés',
    },
    resenas: {
      titulo: 'Ce que disent les voyageurs',
      subtitulo: 'Vingt avis de personnes qui ont déjà fait le voyage. Sans étoiles : nous n’avons pas la trace de la note attribuée par chacun.',
      todas: 'Lire les vingt',
    },
    faq: {
      kicker: 'Avant de réserver',
      h2: 'Des réponses claires',
      todas: 'Voir toutes les questions',
      items: [
        {
          q: 'Comment réserver une excursion à San Blas ?',
          a: 'Ouvrez l’excursion de votre choix, choisissez la date et les voyageurs, puis payez l’acompte en ligne par carte (frais de carte de {tarjeta} % inclus). Le reste se paie le jour de l’excursion. Bateaux privés, grands groupes et séjours sur mesure s’organisent sur WhatsApp.',
        },
        {
          q: 'À quelle heure est la prise en charge, et combien dure la journée ?',
          a: 'La prise en charge a lieu entre 5 h et 5 h 45 à votre hébergement de Panama. La route jusqu’à Cartí prend environ deux heures et demie dans chaque sens : de porte à porte, la journée dure environ 14 heures.',
        },
        {
          q: 'Qu’est-ce que la taxe de la comarque Guna Yala ?',
          a: 'Une taxe d’entrée fixée par les autorités guna : {impExtranjero} pour les étrangers et {impResidente} pour les résidents, par personne. Elle n’est pas incluse dans le prix et se paie à la frontière de Guna Yala, en espèces ou par carte au chauffeur.',
        },
        {
          q: 'Que se passe-t-il si la mer est trop agitée ?',
          a: 'Si l’excursion est annulée pour cause de météo ou d’état de la mer, vous avez un report gratuit ou un remboursement intégral.',
        },
        {
          q: 'Journée ou nuit sur place ?',
          a: 'Les deux incluent le bateau, les îles et le déjeuner. Rester la nuit ajoute le coucher de soleil, un ciel vraiment noir et un dîner guna traditionnel, et répartit la longue route sur deux jours.',
        },
      ],
    },
    cierre: {
      h2: 'Votre journée à San Blas commence à 5 h.',
      sub: 'Choisissez l’excursion et la date ce soir ; le chauffeur frappe à votre porte demain matin.',
      reservar: 'Réserver en ligne',
      whatsapp: 'Demander sur WhatsApp',
    },
    barra: { desde: 'dès', reservar: 'Réserver' },
  },

  'pt-br': {
    hero: {
      kicker: 'O guia de Guna Yala · Panamá',
      h1: 'As ilhas de San Blas, do jeito certo.',
      acento: 'do jeito certo.',
      sub: 'Passeios de um dia e noites nas ilhas com guias Guna, busca no seu hotel na Cidade do Panamá e almoço na praia. Escolha o dia, reserve online e pague o resto no dia do passeio.',
      verTours: 'Explorar as ilhas',
      whatsapp: 'Perguntar no WhatsApp',
      waMsg: 'Olá! Estou planejando uma viagem a San Blas e tenho uma pergunta.',
    },
    tarjeta: {
      titulo: 'Passeio de um dia a San Blas',
      desde: 'a partir de {precio} por pessoa',
      elige: 'Escolha o seu dia',
      boton: 'Ver datas e reservar',
      hoy: 'Hoje você garante sua vaga com {monto} por adulto',
      resto: 'Sinal mais 7 % de taxa do cartão. O resto, no dia do passeio.',
      privado: 'Lancha privada ou grupo de 10 ou mais? Fale com a gente no WhatsApp',
    },
    tours: {
      clasico: { nombre: 'Passeio Clássico de um Dia', linea: 'Duas ilhas e a Piscina Natural, com almoço na praia.' },
      vip: { nombre: 'Passeio VIP de um Dia', linea: 'Isla Hierva, snorkel no naufrágio de Perro Chico, a Piscina Natural e uma comunidade Guna.' },
      diablo: { nombre: 'Passeio à Isla Diablo', linea: 'Isla Diablo, Isla Hierva, a piscina de estrelas-do-mar e uma aldeia Guna.' },
    },
    confianza: {
      valoracion: '{rating}/5 em mais de {count} avaliações',
      recogida: 'Busca no hotel a partir das 5h',
      almuerzo: 'Almoço incluído',
      guias: 'Guias Guna',
      mar: 'Remarcação grátis se o mar não deixar',
    },
    dias: {
      kicker: 'Passeios de um dia',
      h2: 'Escolha o seu dia',
      sub: 'Todos buscam você no hotel na Cidade do Panamá, atravessam a estrada da selva até Cartí e levam você de lancha rápida. O que acontece na água, você escolhe.',
      porPersona: 'por pessoa',
      duracion: 'Dia inteiro · volta 18h30–19h30',
      reservar: 'Ver datas',
      privadoNombre: 'Cayos Holandeses de lancha privada',
      privadoLinea: 'O recife mais distante e mais cristalino de San Blas, numa lancha só de vocês.',
      porLancha: 'por lancha, até {n} pessoas',
      privadoBoton: 'Pedir a lancha privada',
    },
    atlas: {
      kicker: 'O atlas das ilhas',
      h2: 'Escolha sua ilha. A gente leva você.',
      sub: 'Toque numa ilha para ver como ela é, qual passeio para lá e quanto custa. Cada ilha também tem o seu guia completo.',
      nota: 'Mapa ilustrativo, fora de escala',
      puerto: 'Porto de Cartí',
      tierra: 'Panamá',
      toursAqui: 'Passeios que podem parar aqui',
      desde: 'a partir de',
      reservar: 'Reservar um passeio aqui',
      guia: 'Ler o guia da ilha',
      soloPrivado: 'Só de lancha privada',
      privadoBoton: 'Ver a lancha privada',
      sinTour: 'Nenhum passeio de um dia para aqui de forma fixa. Escreva para a gente e dizemos o melhor jeito de chegar.',
      preguntar: 'Perguntar no WhatsApp',
      habitada: 'Aqui vive uma comunidade Guna',
      deshabitada: 'Ilhota desabitada',
      elegir: 'Escolha uma ilha',
      leyendaTour: 'Passeio reservável',
      leyendaGuia: 'Guia da ilha',
      leyendaPuerto: 'Todas as lanchas saem de Cartí',
      rutaTitulo: "Como é o dia",
      ruta: [["5h00", "Busca no seu hotel na Cidade do Panamá"], ["≈ 2h30", "De 4x4 pela estrada da selva até Cartí"], ["De lancha", "Lancha rápida até as ilhas"], ["18h30–19h30", "De volta ao hotel, com ilhas e almoço"]],
    },
    guia: {
      kicker: 'Planeje como quem é de lá',
      h2: 'O guia, capítulo por capítulo',
      sub: 'Escrito com as notas de briefing do próprio operador: a estrada, o clima, o que levar e como visitar Guna Yala com respeito.',
      leer: 'Ler o capítulo',
      todas: 'Todos os guias',
      blog: 'Novidades do blog',
    },
    estadias: {
      kicker: 'Passe a noite',
      h2: 'Quando o pessoal do dia vai embora, a ilha é sua',
      sub: 'O pôr do sol, um céu sem poluição luminosa e um jantar Guna. Refeições e lancha incluídas; você escolhe a cama.',
      porNoche: 'por pessoa, por noite',
      overwater: 'Cabana sobre o mar',
      privada: 'Cabana privada na praia',
      sencilla: 'Camping ou hostel compartilhado',
      ver: 'Ver a estadia',
      yates: 'O arquipélago só para vocês? Veja os veleiros privados',
    },
    resenas: {
      titulo: 'O que dizem os viajantes',
      subtitulo: 'Vinte avaliações de quem já fez a viagem. Sem estrelas: não temos registro da nota que cada pessoa deu.',
      todas: 'Ler as vinte',
    },
    faq: {
      kicker: 'Antes de reservar',
      h2: 'Respostas diretas',
      todas: 'Ver todas as perguntas',
      items: [
        {
          q: 'Como reservo um passeio a San Blas?',
          a: 'Abra o passeio que quiser, escolha a data e os viajantes e pague o sinal online com cartão (inclui {tarjeta} % de taxa do cartão). O resto é pago no dia do passeio. Lanchas privadas, grupos grandes e pacotes sob medida são combinados pelo WhatsApp.',
        },
        {
          q: 'Que horas é a busca e quanto dura o dia?',
          a: 'A busca é das 5h às 5h45 na sua hospedagem na Cidade do Panamá. A estrada até Cartí leva umas duas horas e meia em cada sentido, então de porta a porta o dia dura cerca de 14 horas.',
        },
        {
          q: 'O que é a taxa da comarca Guna Yala?',
          a: 'Uma taxa de entrada definida pelas autoridades Guna: {impExtranjero} para estrangeiros e {impResidente} para residentes, por pessoa. Não está incluída no preço do passeio e é paga na fronteira de Guna Yala, em dinheiro ou com cartão ao motorista.',
        },
        {
          q: 'E se o mar estiver agitado demais?',
          a: 'Se o passeio for cancelado por clima ou condições do mar, você tem remarcação grátis ou reembolso integral.',
        },
        {
          q: 'Passeio de um dia ou dormir na ilha?',
          a: 'Os dois incluem a lancha, as ilhas e o almoço. Dormir na ilha soma o pôr do sol, um céu noturno realmente escuro e um jantar Guna tradicional, e divide a estrada longa em dois dias.',
        },
      ],
    },
    cierre: {
      h2: 'Seu dia em San Blas começa às 5h.',
      sub: 'Escolha o passeio e a data hoje à noite; o motorista bate na sua porta amanhã cedo.',
      reservar: 'Reservar online',
      whatsapp: 'Perguntar no WhatsApp',
    },
    barra: { desde: 'a partir de', reservar: 'Reservar' },
  },
};
