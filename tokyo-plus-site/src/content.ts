/**
 * Contenido bilingüe y datos de la home de Tokyo Plus Bogotá.
 *
 * Reglas de contenido:
 * - Todo lo que se muestra viene de fuentes verificables: sitio actual, ZIP de fotos
 *   reales y Excel de keywords. No hay testimonios ni métricas inventadas.
 * - m², tarifas y rating quedan FUERA hasta que el cliente entregue el dato oficial:
 *   el array `reviews` se deja vacío a propósito (ver sección de prueba social).
 * - Los enlaces operativos de huéspedes/propietarios apuntan hoy al sitio vigente;
 *   migrarlos a tokyobogotarentals.com cuando esas páginas existan en el dominio nuevo.
 */

export const SITE = {
  domain: "https://tokyobogotarentals.com",
  /** WhatsApp de contacto/reservas (número indicado por el cliente). */
  whatsapp: "17874343424",
  /** Motor de reservas del apartamento (Hospitri). Parámetros de fecha no se aceptan por URL: el motor los recibe por POST. */
  hospitri:
    "https://booking.hospitri.com/vacation/apartment-bogota-modern-studio-central-area-gym-north-chico-802566.html",
  airbnb: "https://www.airbnb.com/wishlists/v/1448605223?",
  legacy: "https://www.tokyoplusbogota.com",
} as const;

export type Locale = "es" | "en";

export const waLink = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

/** Alias de compatibilidad: mismo número de WhatsApp del cliente. */
export const bookingWaLink = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

export const apartments = [
  {
    id: "estudio-tokyo",
    name: "Estudio Tokyo",
    nameEn: "Tokyo Studio",
    kind: "Estudio abierto",
    kindEn: "Open studio",
    guests: "1–2 huéspedes",
    guestsEn: "1–2 guests",
    features: ["Cocina equipada", "Baño privado", "Escritorio"],
    featuresEn: ["Equipped kitchen", "Private bathroom", "Desk"],
    image: "/images/apartamentos/apartamento-estudio-cocina-y-comedor.webp",
    alt: "Estudio amoblado de Tokyo Plus con cocina integrada y comedor, Chicó Norte Bogotá",
    altEn: "Furnished Tokyo Plus studio with integrated kitchen and dining area, Chicó Norte Bogotá",
  },
  {
    id: "suite-chico",
    name: "Suite Chicó",
    nameEn: "Chicó Suite",
    kind: "Dormitorio con ventanales",
    kindEn: "Bedroom with large windows",
    guests: "1–2 huéspedes",
    guestsEn: "1–2 guests",
    features: ["Cama doble", "Ventanales amplios", "Wi-Fi de alta velocidad"],
    featuresEn: ["Double bed", "Large windows", "High-speed Wi-Fi"],
    image: "/images/apartamentos/apartamento-dormitorio-ventanales-amplios.webp",
    alt: "Dormitorio amoblado con ventanales amplios en apartamento de Tokyo Plus Bogotá",
    altEn: "Furnished bedroom with large windows in a Tokyo Plus Bogotá apartment",
  },
  {
    id: "apartamento-luz",
    name: "Apartamento Luz",
    nameEn: "Light Apartment",
    kind: "Sala y dormitorio",
    kindEn: "Living area and bedroom",
    guests: "1–2 huéspedes",
    guestsEn: "1–2 guests",
    features: ["Luz natural", "Zona de estar", "Cocina privada"],
    featuresEn: ["Natural light", "Living area", "Private kitchen"],
    image: "/images/apartamentos/apartamento-sala-dormitorio-luz-natural.webp",
    alt: "Sala y dormitorio con luz natural en apartamento amoblado Tokyo Plus",
    altEn: "Living and sleeping area with natural light in a furnished Tokyo Plus apartment",
  },
  {
    id: "estudio-japandi",
    name: "Estudio Japandi",
    nameEn: "Japandi Studio",
    kind: "Estudio compacto",
    kindEn: "Compact studio",
    guests: "1 huésped",
    guestsEn: "1 guest",
    features: ["Diseño minimalista", "Cocina equipada", "Baño privado"],
    featuresEn: ["Minimalist design", "Equipped kitchen", "Private bathroom"],
    image: "/images/apartamentos/apartamento-estudio-pared-verde-y-cama.webp",
    alt: "Estudio compacto de inspiración japonesa con pared verde y cama en Tokyo Plus",
    altEn: "Compact Japanese-inspired studio with green wall and bed at Tokyo Plus",
  },
] as const;

export const gallery = [
  {
    src: "/images/galeria/galeria-estudio-01.webp",
    alt: "Apartamento tipo estudio amoblado en Tokyo Plus, North Chicó, Bogotá",
    altEn: "Furnished studio apartment at Tokyo Plus, North Chicó, Bogotá",
    caption: "Apartamento tipo estudio",
    captionEn: "Furnished studio apartment",
    body: "Interior amoblado en Tokyo Plus, North Chicó, Bogotá.",
    bodyEn: "Furnished interior at Tokyo Plus, North Chicó, Bogotá.",
  },
  {
    src: "/images/galeria/galeria-estudio-02.webp",
    alt: "Interior de estudio amoblado en Tokyo Plus Bogotá, North Chicó",
    altEn: "Furnished studio interior at Tokyo Plus Bogotá, North Chicó",
    caption: "Apartamento tipo estudio",
    captionEn: "Furnished studio apartment",
    body: "Espacio equipado para estadías cortas o prolongadas.",
    bodyEn: "Equipped space for short or extended stays.",
  },
  {
    src: "/images/galeria/galeria-estudio-03.webp",
    alt: "Estudio amoblado moderno en Tokyo Plus, Chicó Norte, Bogotá",
    altEn: "Modern furnished studio at Tokyo Plus, Chicó Norte, Bogotá",
    caption: "Apartamento tipo estudio",
    captionEn: "Furnished studio apartment",
    body: "Ambiente moderno y funcional para viajar o trabajar.",
    bodyEn: "Modern, functional space for travel or work.",
  },
  {
    src: "/images/galeria/galeria-estudio-04.webp",
    alt: "Apartamento amoblado tipo estudio en North Chicó, Bogotá, Tokyo Plus",
    altEn: "Furnished studio apartment in North Chicó, Bogotá, Tokyo Plus",
    caption: "Apartamento tipo estudio",
    captionEn: "Furnished studio apartment",
    body: "Comodidad y privacidad en una ubicación estratégica.",
    bodyEn: "Comfort and privacy in a strategic location.",
  },
  {
    src: "/images/galeria/galeria-estudio-05.webp",
    alt: "Estudio equipado en Tokyo Plus Bogotá para viajeros y estadías corporativas",
    altEn: "Equipped studio at Tokyo Plus Bogotá for travelers and corporate stays",
    caption: "Apartamento tipo estudio",
    captionEn: "Furnished studio apartment",
    body: "Ideal para viajeros de negocios, turistas y estadías largas.",
    bodyEn: "Ideal for business travelers, tourists and extended stays.",
  },
  {
    src: "/images/galeria/galeria-estudio-06.webp",
    alt: "Apartamento tipo estudio amoblado en Bogotá, Tokyo Plus North Chicó",
    altEn: "Furnished studio apartment in Bogotá, Tokyo Plus North Chicó",
    caption: "Apartamento tipo estudio",
    captionEn: "Furnished studio apartment",
    body: "Diseño práctico con lo esencial para tu estadía en Bogotá.",
    bodyEn: "Practical design with the essentials for your Bogotá stay.",
  },
  {
    src: "/images/galeria/galeria-areas-comunes-01.webp",
    alt: "Áreas comunes de Tokyo Plus en North Chicó, Bogotá",
    altEn: "Common areas at Tokyo Plus in North Chicó, Bogotá",
    caption: "Áreas comunes",
    captionEn: "Common areas",
    body: "Espacios compartidos del edificio para complementar tu estadía.",
    bodyEn: "Shared building spaces to complement your stay.",
  },
  {
    src: "/images/galeria/galeria-areas-comunes-02.webp",
    alt: "Zona común del edificio Tokyo Plus en Chicó Norte, Bogotá",
    altEn: "Common area at Tokyo Plus building in Chicó Norte, Bogotá",
    caption: "Áreas comunes",
    captionEn: "Common areas",
    body: "Ambientes pensados para trabajar, descansar o recibir visitas.",
    bodyEn: "Spaces designed for work, rest or hosting visitors.",
  },
  {
    src: "/images/galeria/galeria-areas-comunes-03.webp",
    alt: "Espacios comunes de Tokyo Plus Bogotá en North Chicó",
    altEn: "Shared spaces at Tokyo Plus Bogotá in North Chicó",
    caption: "Áreas comunes",
    captionEn: "Common areas",
    body: "Servicios del edificio en una ubicación conectada del norte de Bogotá.",
    bodyEn: "Building amenities in a connected North Bogotá location.",
  },
  {
    src: "/images/galeria/galeria-areas-comunes-04.webp",
    alt: "Área común de Tokyo Plus, alojamiento en North Chicó, Bogotá",
    altEn: "Common area at Tokyo Plus, accommodation in North Chicó, Bogotá",
    caption: "Áreas comunes",
    captionEn: "Common areas",
    body: "Un entorno cómodo para complementar tu experiencia en Tokyo Plus.",
    bodyEn: "A comfortable setting to complement your Tokyo Plus experience.",
  },
] as const;

export const amenities = [
  {
    id: "wifi",
    title: "Wi-Fi de alta velocidad",
    titleEn: "High-speed Wi-Fi",
    body: "Conéctate para trabajar, planear tu día o descansar sin interrupciones.",
    bodyEn: "Stay connected for work, planning or a quiet night in.",
    image: "",
    icon: "⌁",
  },
  {
    id: "coworking",
    title: "Salas de co-working",
    titleEn: "Co-working rooms",
    body: "Espacios de trabajo y reuniones dentro del edificio, con luz natural.",
    bodyEn: "Work and meeting spaces inside the building, with natural light.",
    image: "/images/amenities/coworking/coworking-sala-reunion-madera-tokyo-plus.webp",
    alt: "Sala de co-working con mesa de madera en Tokyo Plus Bogotá",
    altEn: "Co-working room with wooden table at Tokyo Plus Bogotá",
    icon: "",
  },
  {
    id: "gym",
    title: "Gimnasio 24/7",
    titleEn: "24/7 gym",
    body: "Mantén tu rutina a cualquier hora con equipos disponibles todo el día.",
    bodyEn: "Keep your routine at any hour with equipment available all day.",
    image: "/images/amenities/gym/gimnasio-24-7-cintas-y-pesas-tokyo-plus.webp",
    alt: "Gimnasio de Tokyo Plus con cintas y pesas disponibles 24 horas",
    altEn: "Tokyo Plus gym with treadmills and weights available 24 hours",
    icon: "",
  },
  {
    id: "terraza",
    title: "Terraza panorámica",
    titleEn: "Panoramic terrace",
    body: "Una azotea abierta para tomar aire y mirar Bogotá desde arriba.",
    bodyEn: "An open rooftop to pause and take in Bogotá from above.",
    image: "/images/amenities/terraza/terraza-panoramica-vista-ciudad-bogota.webp",
    alt: "Terraza panorámica de Tokyo Plus con vista a Bogotá",
    altEn: "Panoramic rooftop terrace at Tokyo Plus overlooking Bogotá",
    icon: "",
  },
  {
    id: "asistencia",
    title: "Seguridad y asistencia 24/7",
    titleEn: "Security and 24/7 assistance",
    body: "Un equipo presente todo el día, en recepción y por WhatsApp.",
    bodyEn: "A team on site and on WhatsApp throughout the day.",
    image: "/images/amenities/recepcion/lobby-recepcion-luz-natural.webp",
    alt: "Recepción iluminada de Tokyo Plus Bogotá con equipo de asistencia",
    altEn: "Bright Tokyo Plus Bogotá reception desk with assistance team",
    icon: "",
  },
  {
    id: "parqueadero",
    title: "Parqueadero privado",
    titleEn: "Private parking",
    body: "Consulta disponibilidad de cupo al reservar tu estadía.",
    bodyEn: "Ask about parking availability when you book your stay.",
    image: "",
    icon: "P",
  },
] as const;

/**
 * Guías locales del huésped. La idea didáctica (explicar el uso de cada servicio
 * en pasos cortos) viene del sitio de referencia, pero textos, rutas e imágenes
 * son propios: ningún enlace sale a tokyoplusbogota.com.
 */
export const localServices = [
  {
    id: "instructivos",
    titleEs: "Instructivos de uso del apartamento",
    titleEn: "Apartment user guides",
    intentEs: "Cómo usar la lavadora y la estufa de inducción",
    intentEn: "How to use the washing machine and induction cooktop",
    summaryEs: "Guías visuales y paso a paso para usar los electrodomésticos y servicios del apartamento sin salir de esta web.",
    summaryEn: "Step-by-step visual guides for the apartment appliances and services, all inside this site.",
    scheduleEs: "Disponible 24/7",
    scheduleEn: "Available 24/7",
    image: "/images/apartamentos/apartamento-cocina-moderna-grifo-negro.webp",
    altEs: "Estufa de inducción y cocina equipada en apartamento amoblado Tokyo Plus en Chicó Norte",
    altEn: "Induction cooktop and equipped kitchen in a furnished Tokyo Plus apartment in Chicó Norte",
    blocksEs: [
      ["Lavadora del apartamento", ["Abre la tapa y revisa que no queden objetos en el tambor.", "Selecciona el programa según el tipo de prenda y añade detergente.", "Al terminar, retira la ropa y deja la tapa abierta para ventilación."]],
      ["Estufa de inducción", ["Coloca la sartén o la olla sobre la zona marcada antes de encender.", "Ajusta el nivel de potencia con el control táctil; la superficie no se calienta sola.", "Apaga la zona y retira la batería de cocina cuando termines."]],
    ],
    blocksEn: [
      ["The apartment washing machine", ["Open the lid and check that nothing is left in the drum.", "Choose the programme for your garments and add detergent.", "When it finishes, remove the laundry and leave the lid open to air out."]],
      ["The induction cooktop", ["Place your pan or pot on the marked zone before switching it on.", "Adjust the power level with the touch control; the surface does not heat by itself.", "Turn the zone off and remove your cookware when you are done."]],
    ],
  },
  {
    id: "desayunos",
    titleEs: "Desayunos en tu apartamento",
    titleEn: "Breakfast at your apartment",
    intentEs: "Opciones de desayuno en Bogotá para huéspedes",
    intentEn: "Breakfast options in Bogotá for guests",
    summaryEs: "Ideas prácticas y coordinación de horarios para empezar el día sin salir del edificio.",
    summaryEn: "Practical ideas and timing coordination to start the day without leaving the building.",
    scheduleEs: "Mañanas, sujeto a programación",
    scheduleEn: "Mornings, subject to schedule",
    image: "/images/apartamentos/apartamento-comedor-mesa-dos-sillas-bogota.webp",
    altEs: "Comedor con mesa para dos en apartamento amoblado Tokyo Plus, espacio para desayunar en Bogotá",
    altEn: "Dining nook with table for two in a furnished Tokyo Plus apartment, a place for breakfast in Bogotá",
    blocksEs: [
      ["Cómo coordinar tu desayuno", ["Revisa las opciones disponibles la noche anterior.", "Indica tu horario y preferencias al equipo de asistencia.", "Confirma la entrega en recepción o en la unidad según disponibilidad."]],
    ],
    blocksEn: [
      ["How to arrange your breakfast", ["Check the available options the night before.", "Share your preferred time and choices with the assistance team.", "Confirm delivery at reception or in your unit, subject to availability."]],
    ],
  },
  {
    id: "transporte",
    titleEs: "Transporte y traslados desde Chicó Norte",
    titleEn: "Transport and transfers from Chicó Norte",
    intentEs: "Cómo llegar y moverse desde Chicó Norte, Bogotá",
    intentEn: "How to get around from Chicó Norte, Bogotá",
    summaryEs: "Rutas sugeridas, puntos de recogida y tiempos estimados para moverte por la ciudad.",
    summaryEn: "Suggested routes, pick-up points and estimated times to move around the city.",
    scheduleEs: "Bajo reserva previa",
    scheduleEn: "By prior arrangement",
    image: "/images/entorno/vista-bogota-norte-desde-terraza-tokyo-plus.webp",
    altEs: "Vista del norte de Bogotá desde la terraza de Tokyo Plus, referencia para traslados en Chicó Norte",
    altEn: "View of northern Bogotá from the Tokyo Plus terrace, a reference point for transfers in Chicó Norte",
    blocksEs: [
      ["Traslado al aeropuerto", ["Chicó Norte está al nororiente y El Dorado al occidente: reserva con 30 a 45 minutos de anticipación según el tráfico."]],
      ["Movilidad urbana", ["La zona financiera de la Calle 100 y la Autopista Norte quedan cerca; pide referencias al equipo antes de salir."]],
    ],
    blocksEn: [
      ["Airport transfer", ["Chicó Norte is in the north-east and El Dorado airport lies to the west: allow 30 to 45 minutes depending on traffic."]],
      ["Getting around the city", ["The Calle 100 business district and Autopista Norte are nearby; ask the team for directions before you leave."]],
    ],
  },
  {
    id: "servicio-de-aseo",
    titleEs: "Servicio de aseo y mantenimiento",
    titleEn: "Housekeeping and maintenance",
    intentEs: "Servicio de aseo para apartamentos amoblados en Bogotá",
    intentEn: "Housekeeping for furnished apartments in Bogotá",
    summaryEs: "Frecuencias, protocolos de ingreso y solicitudes internas para mantener tu unidad lista.",
    summaryEn: "Schedules, entry protocols and in-house requests to keep your unit ready.",
    scheduleEs: "Turnos programados",
    scheduleEn: "Scheduled shifts",
    image: "/images/apartamentos/apartamento-bano-lavamanos-y-espejo.webp",
    altEs: "Baño con lavamanos y espejo en apartamento amoblado Tokyo Plus Bogotá",
    altEn: "Bathroom with sink and mirror in a furnished Tokyo Plus Bogotá apartment",
    blocksEs: [
      ["Cómo pedir una reposición", ["Escribe al equipo por WhatsApp con el número de unidad y el insumo que necesitas."]],
      ["Protocolo de ingreso", ["El equipo coordina el horario y confirma la entrada antes de acceder a la unidad."]],
    ],
    blocksEn: [
      ["How to request a restock", ["Message the team on WhatsApp with your unit number and the item you need."]],
      ["Entry protocol", ["The team agrees a time and confirms access before entering your unit."]],
    ],
  },
  {
    id: "lava-y-seca",
    titleEs: "Lava y seca: lavandería del edificio",
    titleEn: "Laundry: wash and dry",
    intentEs: "Servicio de lava y seca en apartamento amoblado Bogotá",
    intentEn: "Wash and dry service in a Bogotá furnished apartment",
    summaryEs: "Condiciones de entrega, cuidado de prendas y tiempos estimados de devolución.",
    summaryEn: "Drop-off conditions, garment care and estimated return times.",
    scheduleEs: "Recepción y entrega diaria",
    scheduleEn: "Daily drop-off and pick-up",
    image: "/images/apartamentos/apartamento-cocina-lavadora-y-refrigerador.webp",
    altEs: "Lavadora y refrigerador en la cocina de un apartamento amoblado Tokyo Plus en Bogotá",
    altEn: "Washing machine and refrigerator in the kitchen of a furnished Tokyo Plus apartment in Bogotá",
    blocksEs: [
      ["Entrega", ["Separa las prendas delicadas, identifica tu unidad y entrega la bolsa en recepción."]],
      ["Devolución", ["Confirma el tiempo estimado con el equipo y revisa las prendas al recibirlas."]],
    ],
    blocksEn: [
      ["Drop-off", ["Separate delicate items, label your unit and hand the bag in at reception."]],
      ["Pick-up", ["Confirm the estimated time with the team and check your garments when you receive them."]],
    ],
  },
  {
    id: "parqueadero",
    titleEs: "Parqueadero y acceso vehicular",
    titleEn: "Parking and vehicle access",
    intentEs: "Parqueadero privado en Chicó Norte, Bogotá",
    intentEn: "Private parking in Chicó Norte, Bogotá",
    summaryEs: "Disponibilidad de cupo, registro del vehículo y normas de acceso al edificio.",
    summaryEn: "Space availability, vehicle registration and building access rules.",
    scheduleEs: "Control de acceso continuo",
    scheduleEn: "Continuous access control",
    image: "/images/amenities/terraza/terraza-puertas-rojas-edificio-tokyo-plus.webp",
    altEs: "Acceso al edificio Tokyo Plus con puertas rojas, Chicó Norte Bogotá",
    altEn: "Entrance to the Tokyo Plus building with red doors, Chicó Norte Bogotá",
    blocksEs: [
      ["Registro del vehículo", ["Comparte placa, modelo y fechas de estadía al confirmar tu reserva."]],
      ["Acceso", ["Usa el control de la entrada y respeta los espacios asignados; consulta cupos en recepción."]],
    ],
    blocksEn: [
      ["Vehicle registration", ["Share the plate, model and stay dates when confirming your booking."]],
      ["Access", ["Use the entry control and respect assigned spaces; ask reception about availability."]],
    ],
  },
] as const;

export const landings = [
  { slug: "apartahotel-bogota", es: "Apartahotel en Bogotá", en: "Apart-hotel in Bogotá" },
  { slug: "hotel-boutique-bogota", es: "Hotel boutique en Bogotá", en: "Boutique hotel in Bogotá" },
  { slug: "apartamentos-por-dias-bogota", es: "Apartamentos por días", en: "Apartments by the day" },
  { slug: "apartamentos-turisticos-bogota", es: "Apartamentos turísticos", en: "Tourist apartments" },
  { slug: "apartamentos-amoblados-bogota-por-meses", es: "Apartamentos por meses", en: "Apartments by the month" },
  { slug: "apartamentos-chico-norte", es: "Apartamentos en Chicó Norte", en: "Apartments in Chicó Norte" },
] as const;

export const copy = {
  es: {
    announcement: "ESTADÍAS FLEXIBLES · CHICÓ NORTE, BOGOTÁ",
    nav: ["Apartamentos", "Amenidades", "Corporativo", "Guía Chicó", "Propietarios"],
    navApartamentos: "Apartamentos",
    navCoworking: "Co-working",
    navGuias: "Guías del Huésped",
    navPropietarios: "Propietarios",
    reserve: "Reservar",
    langLabel: "Idioma",
    heroEyebrow: "TOKYO PLUS · CHICÓ, BOGOTÁ",
    heroTitle: "Tokyo Plus – Apartamentos tipo estudio amoblados en Bogotá",
    heroLead:
      "Estudios y apartamentos con servicios para estadías cortas o extendidas en Chicó, norte de Bogotá, cerca de la Calle 100 y la Autopista Norte. Una opción práctica para viajes de negocio, con cocina equipada, coworking, gimnasio y terraza.",
    heroNote: "Alquiler por días o meses · una unidad privada en Tokyo Plus, no el edificio completo",
    heroPrimary: "Ver disponibilidad",
    heroSecondary: "Explorar apartamentos",
    heroCaption: "Tokyo Plus · Chicó Norte, Bogotá",
    bookingTitle: "Consulta tu estadía",
    bookingPrice: "Desde US$ 30 / noche",
    checkIn: "Llegada",
    checkOut: "Salida",
    guests: "Huéspedes",
    guestOptions: ["1 huésped", "2 huéspedes", "3 huéspedes", "4 huéspedes"],
    bookingNote: "La reserva se confirma en Hospitri. Si prefieres hablar con nosotros, escríbenos por WhatsApp.",
    bookingWaCta: "Reservar por WhatsApp",
    bookingWaMessage:
      "Hola, quiero reservar un estudio amoblado en Tokyo Plus, Chicó (Bogotá). ¿Me ayudan con la disponibilidad?",
    dateError: "La salida debe ser posterior a la llegada.",
    bookingMessage: (arrival: string, departure: string, guests: string) =>
      `Hola, quiero reservar en Tokyo Plus, Chicó (Bogotá). Llegada: ${arrival}. Salida: ${departure}. Huéspedes: ${guests}.`,


    showcaseBlocks: [
      {
        id: "estudio",
        eyebrow: "EL ESTUDIO",
        title: "Un estudio amoblado, listo para llegar",
        body: "Apartamento tipo estudio en Tokyo Plus (no es todo el edificio), en North Chicó, Chapinero, Bogotá. 205 ft² (19 m²), 5.º piso con ascensor, unidad esquinera posterior.",
        items: [
          "Cama queen, cocina moderna y comedor para dos",
          "Lavadora-secadora todo en uno y caja fuerte",
          "Wi-Fi de alta velocidad, escritorio integrado y TV con Netflix",
          "Flores y fruta fresca a la llegada",
          "A 30–45 min del aeropuerto El Dorado, según el tráfico",
        ],
        src: "/images/galeria/galeria-estudio-01.webp",
        alt: "Apartamento tipo estudio amoblado en Tokyo Plus, North Chicó, Bogotá",
      },
      {
        id: "edificio",
        eyebrow: "SERVICIOS DEL EDIFICIO",
        title: "Comodidades que facilitan tu estadía",
        body: "Áreas comunes y servicios del edificio Tokyo Plus en North Chicó, Bogotá, disponibles para los huéspedes del estudio.",
        items: [
          "Coworking, gimnasio y sala de conferencias (reserva en recepción)",
          "Lavandería y terraza panorámica con vista a la ciudad y montañas",
          "Parqueadero: COP 40.000/noche (aprox. US$ 12)",
          "Lun–sáb 6:00 AM a 10:00 PM; salida posible domingos; lote público al lado",
        ],
        src: "/images/galeria/galeria-areas-comunes-01.webp",
        alt: "Áreas comunes y servicios del edificio Tokyo Plus en North Chicó, Bogotá",
      },
      {
        id: "entorno",
        eyebrow: "UBICACIÓN Y ENTORNO",
        title: "North Chicó, conectado con lo que necesitas",
        body: "El estudio queda en North Chicó, Chapinero, Bogotá: una zona práctica para viajes de negocios, turismo o estadías largas.",
        items: [
          "Parada de TransMilenio al frente; Subway y Dunkin' Donuts en el edificio",
          "Farmacias y Olímpica a pocos pasos; Smart Fit a ~15 min a pie",
          "Ciclorrutas, Zona G, Zona T, museos y centro histórico",
          "Mercado de Usaquén: fines de semana y festivos, ~15 min en taxi",
        ],
        src: "/images/galeria/galeria-areas-comunes-03.webp",
        alt: "Entorno y ubicación de Tokyo Plus en North Chicó, Chapinero, Bogotá",
      },
      {
        id: "condiciones",
        eyebrow: "HORARIOS Y CONDICIONES",
        title: "Condiciones claras antes de reservar",
        body: "Información clave del apartamento tipo estudio en Tokyo Plus para que planifiques tu llegada con tranquilidad.",
        items: [
          "Check-in: 3:00 PM a 6:00 AM, todos los días",
          "Check-out: antes de las 11:00 AM",
          "Limpieza final US$ 25/reserva · Tarifa de plataforma 4 %",
          "Depósito reembolsable 20 % · No fumar · No mascotas",
          "Cancelación: 30 % desde la reserva hasta 29 días antes del check-in",
        ],
        src: "/images/amenities/terraza/terraza-panoramica-vista-ciudad-bogota.webp",
        alt: "Terraza panorámica en Chicó Norte, Bogotá — Tokyo Plus",
      },
    ],
    factsEyebrow: "NORTH CHICÓ · CHAPINERO · BOGOTÁ",
    factsTitle: "Ficha del estudio",
    factBlocks: [
      {
        id: "estudio",
        label: "El estudio",
        items: [
          "205 ft² (19 m²) · 5.º piso con ascensor · unidad esquinera posterior",
          "Cama queen, cocina moderna y comedor para dos",
          "Lavadora-secadora todo en uno y caja fuerte",
          "Wi-Fi de alta velocidad, escritorio integrado y TV con Netflix",
          "Flores y fruta fresca a la llegada",
          "A 30–45 min del aeropuerto El Dorado, según el tráfico",
        ],
      },
      {
        id: "edificio",
        label: "Edificio",
        items: [
          "Coworking, gimnasio y sala de conferencias (reserva previa en recepción)",
          "Lavandería y terraza panorámica con vista a la ciudad y las montañas",
          "Parqueadero del edificio: COP 40.000/noche (aprox. US$ 12)",
          "Parqueadero lun–sáb de 6:00 AM a 10:00 PM · salida posible los domingos · lote público al lado",
        ],
      },
      {
        id: "entorno",
        label: "Entorno",
        items: [
          "Parada de TransMilenio al frente; Subway y Dunkin' Donuts en el edificio",
          "Farmacias y Olímpica a pocos pasos; Smart Fit a ~15 min a pie",
          "Ciclorrutas, Zona G y Zona T",
          "Museos, centro histórico y Paloquemao",
          "Mercado de Usaquén: fines de semana y festivos, ~15 min en taxi",
        ],
      },
      {
        id: "horarios",
        label: "Horarios y tarifas",
        items: [
          "Check-in: 3:00 PM a 6:00 AM, todos los días",
          "Check-out: antes de las 11:00 AM",
          "Limpieza final: US$ 25 por reserva",
          "Tarifa de plataforma: 4 %",
          "Depósito reembolsable: 20 %",
          "No fumar · no mascotas",
          "Cancelación: 30 % desde la reserva hasta 29 días antes del check-in",
        ],
      },
    ],

    proofEyebrow: "UNA ESTADÍA PENSADA PARA VIVIRLA",
    proofTitle: "Todo lo que necesitas, sin hacer ruido.",
    proofBody:
      "Apartamentos equipados, servicios de edificio y una ubicación que te deja cerca de todo, sin alejarte de ti mismo.",
    proofFacts: [
      ["Diseño", "Interiores inspirados en la serenidad japonesa."],
      ["Independencia", "Cocina privada y espacios propios."],
      ["Tranquilidad", "Asistencia y seguridad disponibles 24/7."],
    ],

    amenitiesEyebrow: "AMENIDADES TOKYO PLUS",
    amenitiesTitle: "La diferencia está en los detalles.",
    amenitiesBody:
      "Servicios reales del edificio, pensados para que tu día a día en Bogotá sea más sencillo.",

    apartmentsEyebrow: "COLECCIÓN DE APARTAMENTOS",
    apartmentsTitle: "Elige tu espacio en Tokyo Plus.",
    apartmentsBody:
      "Apartamentos amoblados con cocina equipada y servicios de edificio. Mira, compara y consulta disponibilidad directa.",
    viewApartment: "Ver apartamento",
    bookDirect: "Reservar directo",
    galleryEyebrow: "GALERÍA",
    galleryTitle: "Conoce el espacio",
    galleryBody: "Fotos reales del estudio y las áreas comunes de Tokyo Plus en North Chicó, Bogotá.",
    galleryOpen: "Ver foto",
    galleryClose: "Cerrar",
    galleryPrev: "Foto anterior",
    galleryNext: "Foto siguiente",

    landingsEyebrow: "GUÍAS POR TIPO DE ESTADÍA",
    landingsTitle: "Encuentra tu opción en Bogotá.",
    landingsBody: "Páginas específicas para cada búsqueda: apartahotel, estadías cortas, turismo o estadías largas en Chicó Norte.",

    locationEyebrow: "GUÍA CHICÓ NORTE",
    locationTitle: "Vive el norte de Bogotá como un local.",
    locationBody:
      "Tokyo Plus está en Chicó Norte, cerca de la Calle 104 y la Autopista Norte, con restaurantes, cafés, parques y la zona financiera de la Calle 100 a mano.",
    locationPoints: [
      "Chicó Norte · Calle 104 y Autopista Norte",
      "Zona financiera y de negocios de la Calle 100",
      "Restaurantes, cafés y parques del sector",
      "No tan cerca al aeropuerto El Dorado: 30–45 minutos en carro",
    ],
    guideTitle: "Guía del barrio",
    guide: [
      ["Cómo llegar", "El aeropuerto El Dorado queda al occidente de la ciudad: calcula entre 30 y 45 minutos en carro según el tráfico."],
      ["Compras y planes", "A Titán Plaza, al occidente de Bogotá, el trayecto en carro toma entre 25 y 40 minutos según el tráfico."],
      ["Estadías largas", "Los apartamentos por meses son una opción para proyectos, trabajo remoto y temporadas en la ciudad."],
    ],

    trustEyebrow: "PRUEBA CON HECHOS",
    trustTitle: "Lo que puedes comprobar antes de reservar.",
    trustBody:
      "Fotografías reales de los espacios, servicios del edificio y un equipo que responde por WhatsApp. Las reseñas verificadas se publicarán cuando el cliente autorice su texto y origen.",
    trustAirbnb: "Ver valoraciones en Airbnb",

    b2bEyebrow: "SOLUCIONES PARA CADA HUÉSPED",
    b2bTitle: "Dos formas de quedarse, una misma experiencia.",
    corporateTitle: "Estadías corporativas",
    corporateBody:
      "Estancias largas, facturación y convenios para equipos que viajan a Bogotá. Cuéntanos tu caso y armamos una propuesta.",
    corporateCta: "Consultar convenio",
    ownersTitle: "Área de propietarios",
    ownersBody:
      "Gestión patrimonial y administración de unidades con el respaldo del equipo Tokyo Plus.",
    ownersCta: "Ver gestión local",

    guideEyebrow: "GUÍA DEL HUÉSPED",
    guideTitle2: "Todo lo que necesitas durante tu estadía.",
    guideBody: "Accesos rápidos resueltos dentro de esta web: sin salir a otros dominios.",
    guestLinks: [
      ["Desayunos", "/desayunos/"],
      ["Instructivos", "/instructivos/"],
      ["Transporte", "/transporte/"],
      ["Aseos", "/aseos/"],
      ["Lava y Seca", "/lava-y-seca/"],
      ["Políticas", "/politicas/"],
      ["Área Propietarios", "/propietarios/"],
    ],

    hubEyebrow: "CENTRO DE GUÍAS LOCALES",
    hubTitle: "Guías prácticas de tu apartamento en Bogotá",
    hubBody:
      "Explicamos el uso de cada elemento y servicio en pasos cortos, con la misma calma y claridad que guían el diseño de Tokyo Plus. Todo se resuelve aquí y vuelve a #apartamentos.",
    hubBack: "Volver a #apartamentos",
    hubStep: "Paso",
    hubRelated: "Cómo se explica cada servicio",
    hubLegalTitle: "Políticas y términos locales",
    hubLegalBody:
      "Las condiciones de estadía, el tratamiento de datos y los términos de uso se atienden directamente con el equipo Tokyo Plus, sin redirigir a otros sitios.",
    hubLegalNote: "Solicitar información",

    faqEyebrow: "PREGUNTAS FRECUENTES",
    faqTitle: "Lo que más nos preguntan.",
    faqBody: "Resolvemos las dudas de quien busca apartamentos amoblados en Bogotá por días o por meses.",
    faq: [
      ["¿Tokyo Plus es un apartahotel o un hotel boutique?", "Funcionamos como un apartahotel: apartamentos amoblados con cocina equipada, servicios de edificio y acompañamiento del equipo, con la privacidad de un espacio propio en lugar de una habitación de hotel boutique."],
      ["¿Puedo reservar apartamentos por meses?", "Sí. Manejamos estadías cortas y también apartamentos por meses para proyectos, trabajo remoto o temporadas largas."],
      ["¿Qué tan cerca está del aeropuerto El Dorado?", "Chicó Norte no queda cerca al aeropuerto El Dorado: el sector está al nororiente de Bogotá y el aeropuerto al occidente, a un trayecto de entre 30 y 45 minutos en carro según el tráfico."],
      ["¿Cómo me muevo a centros comerciales y zonas de negocios?", "La ubicación conecta con la zona financiera de la Calle 100 y los ejes de la Autopista Norte. A Titán Plaza, al occidente de la ciudad, el trayecto en carro toma entre 25 y 40 minutos según el tráfico."],
      ["¿Cómo hago la reserva?", "Escríbenos por WhatsApp con tus fechas de llegada y salida y el número de huéspedes. Te confirmamos disponibilidad y te acompañamos en el proceso de reserva."],
    ],

    finalEyebrow: "TU PRÓXIMA ESTADÍA EMPIEZA AQUÍ",
    finalTitle: "Encuentra tu espacio en Bogotá.",
    finalBody: "Cuéntanos tus fechas y te ayudamos a consultar las opciones disponibles en Tokyo Plus.",
    footerTagline: "Un lugar para estar. Una ciudad para descubrir.",
    footerRights: "Tokyo Plus Bogotá. Todos los derechos reservados.",
    legal: ["Políticas", "Tratamiento de Datos", "Términos"],
  },
  en: {
    announcement: "FLEXIBLE STAYS · CHICÓ NORTE, BOGOTÁ",
    nav: ["Apartments", "Amenities", "Corporate", "Chicó Guide", "Owners"],
    navApartamentos: "Apartments",
    navCoworking: "Co-working",
    navGuias: "Guest Guides",
    navPropietarios: "Owners",
    reserve: "Book now",
    langLabel: "Language",
    heroEyebrow: "TOKYO PLUS · CHICÓ, BOGOTÁ",
    heroTitle: "Tokyo Plus – Furnished Studio Apartments in Bogotá",
    heroLead:
      "Serviced studio apartments for short-term rentals, business travel and extended stays in Chicó, North Bogotá — minutes from Calle 100 and Autopista Norte. Your private unit inside Tokyo Plus, with equipped kitchen, coworking, gym and terrace.",
    heroNote: "Daily or monthly stays · one private unit at Tokyo Plus, not the entire building",
    heroPrimary: "Check availability",
    heroSecondary: "Explore apartments",
    heroCaption: "Tokyo Plus · Chicó Norte, Bogotá",
    bookingTitle: "Plan your stay",
    bookingPrice: "From US$ 30 / night",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Guests",
    guestOptions: ["1 guest", "2 guests", "3 guests", "4 guests"],
    bookingNote: "Bookings are confirmed on Hospitri. If you prefer to talk to us, message us on WhatsApp.",
    bookingWaCta: "Book on WhatsApp",
    bookingWaMessage:
      "Hi, I'd like to book a furnished studio at Tokyo Plus, Chicó (Bogotá). Could you help me with availability?",
    dateError: "Check-out must be after check-in.",
    bookingMessage: (arrival: string, departure: string, guests: string) =>
      `Hi, I'd like to book at Tokyo Plus, Chicó (Bogotá). Check-in: ${arrival}. Check-out: ${departure}. Guests: ${guests}.`,


    showcaseBlocks: [
      {
        id: "estudio",
        eyebrow: "THE STUDIO",
        title: "A furnished studio, ready when you arrive",
        body: "A studio apartment at Tokyo Plus (not the whole building), in North Chicó, Chapinero, Bogotá. 205 ft² (19 m²), 5th floor with elevator, rear corner unit.",
        items: [
          "Queen bed, modern kitchen and dining for two",
          "All-in-one washer-dryer and in-room safe",
          "High-speed Wi-Fi, built-in desk and TV with Netflix",
          "Flowers and fresh fruit on arrival",
          "30–45 min from El Dorado airport, depending on traffic",
        ],
        src: "/images/galeria/galeria-estudio-01.webp",
        alt: "Furnished studio apartment at Tokyo Plus, North Chicó, Bogotá",
      },
      {
        id: "edificio",
        eyebrow: "BUILDING AMENITIES",
        title: "Amenities that make your stay easier",
        body: "Common areas and building services at Tokyo Plus in North Chicó, Bogotá, available to studio guests.",
        items: [
          "Coworking, gym and conference room (book at reception)",
          "Laundry and rooftop terrace with city and mountain views",
          "Parking: COP 40,000/night (about US$ 12)",
          "Mon–Sat 6:00 AM–10:00 PM; Sunday exit possible; public lot next door",
        ],
        src: "/images/galeria/galeria-areas-comunes-01.webp",
        alt: "Common areas and building amenities at Tokyo Plus in North Chicó, Bogotá",
      },
      {
        id: "entorno",
        eyebrow: "LOCATION & AREA",
        title: "North Chicó, connected to what you need",
        body: "The studio is in North Chicó, Chapinero, Bogotá: a practical area for business travel, tourism or longer stays.",
        items: [
          "TransMilenio stop across the street; Subway and Dunkin' Donuts in the building",
          "Pharmacies and Olímpica steps away; Smart Fit about 15 min on foot",
          "Bike lanes, Zona G, Zona T, museums and historic center",
          "Usaquén market: weekends and holidays, about 15 min by taxi",
        ],
        src: "/images/galeria/galeria-areas-comunes-03.webp",
        alt: "Location and surroundings of Tokyo Plus in North Chicó, Chapinero, Bogotá",
      },
      {
        id: "condiciones",
        eyebrow: "HOURS & POLICIES",
        title: "Clear details before you book",
        body: "Key information for the Tokyo Plus studio apartment so you can plan your arrival with confidence.",
        items: [
          "Check-in: 3:00 PM to 6:00 AM, daily",
          "Check-out: before 11:00 AM",
          "Final cleaning US$ 25/booking · Platform fee 4%",
          "Refundable deposit 20% · No smoking · No pets",
          "Cancellation: 30% from booking until 29 days before check-in",
        ],
        src: "/images/amenities/terraza/terraza-panoramica-vista-ciudad-bogota.webp",
        alt: "Panoramic terrace in Chicó Norte, Bogotá — Tokyo Plus",
      },
    ],
    factsEyebrow: "NORTH CHICÓ · CHAPINERO · BOGOTÁ",
    factsTitle: "Studio facts",
    factBlocks: [
      {
        id: "estudio",
        label: "The studio",
        items: [
          "205 ft² (19 m²) · 5th floor with elevator · rear corner unit",
          "Queen bed, modern kitchen and dining for two",
          "All-in-one washer-dryer and in-room safe",
          "High-speed Wi-Fi, built-in desk and TV with Netflix",
          "Flowers and fresh fruit on arrival",
          "30–45 min from El Dorado airport, depending on traffic",
        ],
      },
      {
        id: "edificio",
        label: "Building",
        items: [
          "Coworking, gym and conference room (book at reception)",
          "Laundry and rooftop terrace with city and mountain views",
          "Building parking: COP 40,000/night (about US$ 12)",
          "Parking Mon–Sat 6:00 AM–10:00 PM · Sunday exit possible · public lot next door",
        ],
      },
      {
        id: "entorno",
        label: "Neighborhood",
        items: [
          "TransMilenio stop across the street; Subway and Dunkin' Donuts in the building",
          "Pharmacies and Olímpica steps away; Smart Fit about 15 min on foot",
          "Bike lanes, Zona G and Zona T",
          "Museums, historic center and Paloquemao",
          "Usaquén market: weekends and holidays, about 15 min by taxi",
        ],
      },
      {
        id: "horarios",
        label: "Hours and fees",
        items: [
          "Check-in: 3:00 PM to 6:00 AM, daily",
          "Check-out: before 11:00 AM",
          "Final cleaning: US$ 25 per booking",
          "Platform fee: 4 %",
          "Refundable deposit: 20 %",
          "No smoking · no pets",
          "Cancellation: 30 % from booking until 29 days before check-in",
        ],
      },
    ],

    proofEyebrow: "A STAY MADE TO BE LIVED IN",
    proofTitle: "Everything you need, quietly.",
    proofBody:
      "Equipped apartments, building services and a location that puts the city within reach without losing your sense of space.",
    proofFacts: [
      ["Design", "Interiors inspired by Japanese calm."],
      ["Independence", "A private kitchen and your own space."],
      ["Peace of mind", "Assistance and security available 24/7."],
    ],

    amenitiesEyebrow: "TOKYO PLUS AMENITIES",
    amenitiesTitle: "The difference is in the details.",
    amenitiesBody: "Real building services designed to make every day in Bogotá easier.",

    apartmentsEyebrow: "APARTMENT COLLECTION",
    apartmentsTitle: "Choose your space at Tokyo Plus.",
    apartmentsBody:
      "Furnished apartments with equipped kitchens and building services. Compare and check availability directly.",
    viewApartment: "View apartment",
    bookDirect: "Book direct",
    galleryEyebrow: "GALLERY",
    galleryTitle: "See the space",
    galleryBody: "Real photos of the studio and common areas at Tokyo Plus in North Chicó, Bogotá.",
    galleryOpen: "View photo",
    galleryClose: "Close",
    galleryPrev: "Previous photo",
    galleryNext: "Next photo",

    landingsEyebrow: "STAYS BY TYPE",
    landingsTitle: "Find your option in Bogotá.",
    landingsBody: "Dedicated pages for each search: apart-hotel, short stays, tourism or monthly stays in Chicó Norte.",

    locationEyebrow: "CHICÓ NORTE GUIDE",
    locationTitle: "Live northern Bogotá like a local.",
    locationBody:
      "Tokyo Plus sits in Chicó Norte, near Calle 104 and Autopista Norte, with restaurants, cafés, parks and the Calle 100 business district close by.",
    locationPoints: [
      "Chicó Norte · Calle 104 and Autopista Norte",
      "Calle 100 financial and business district",
      "Restaurants, cafés and parks in the area",
      "Not close to El Dorado airport: 30–45 minutes by car",
    ],
    guideTitle: "Neighbourhood guide",
    guide: [
      ["Getting here", "El Dorado airport is on the west side of the city: allow 30 to 45 minutes by car depending on traffic."],
      ["Shopping and plans", "Titan Plaza is on the west side of Bogotá, a 25 to 40 minute drive depending on traffic."],
      ["Longer stays", "Monthly apartments are an option for projects, remote work and extended seasons in the city."],
    ],

    trustEyebrow: "PROOF YOU CAN CHECK",
    trustTitle: "What you can verify before booking.",
    trustBody:
      "Real photographs of the spaces, building services and a team that answers on WhatsApp. Verified reviews will be published once our client approves their text and source.",
    trustAirbnb: "See ratings on Airbnb",

    b2bEyebrow: "STAYS FOR EVERY GUEST",
    b2bTitle: "Two ways to stay, one same experience.",
    corporateTitle: "Corporate stays",
    corporateBody:
      "Longer stays, invoicing and corporate agreements for teams travelling to Bogotá. Tell us your case and we’ll prepare a proposal.",
    corporateCta: "Ask about agreements",
    ownersTitle: "Owners’ area",
    ownersBody: "Property management and asset administration backed by the Tokyo Plus team.",
    ownersCta: "See local management",

    guideEyebrow: "GUEST GUIDE",
    guideTitle2: "Everything you need during your stay.",
    guideBody: "Quick links resolved inside this site: no redirects to other domains.",
    guestLinks: [
      ["Breakfast", "/desayunos/"],
      ["User guides", "/instructivos/"],
      ["Transport", "/transporte/"],
      ["Housekeeping", "/aseos/"],
      ["Laundry", "/lava-y-seca/"],
      ["Policies", "/politicas/"],
      ["Owners' area", "/propietarios/"],
    ],

    hubEyebrow: "LOCAL GUIDES HUB",
    hubTitle: "Practical guides for your apartment in Bogotá",
    hubBody:
      "We explain how to use every item and service in short steps, with the same calm and clarity that guide Tokyo Plus design. Everything stays here and returns to #apartamentos.",
    hubBack: "Back to #apartamentos",
    hubStep: "Step",
    hubRelated: "How each service is explained",
    hubLegalTitle: "Local policies and terms",
    hubLegalBody:
      "Stay conditions, data processing and terms of use are handled directly with the Tokyo Plus team, without redirecting to other sites.",
    hubLegalNote: "Ask for information",

    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqTitle: "What guests ask us most.",
    faqBody: "Answers for anyone looking for furnished apartments in Bogotá by the day or by the month.",
    faq: [
      ["Is Tokyo Plus an apart-hotel or a boutique hotel?", "We operate as an apart-hotel: furnished apartments with an equipped kitchen, building services and team support, with the privacy of your own space instead of a boutique hotel room."],
      ["Can I book apartments by the month?", "Yes. We host short stays and monthly stays for projects, remote work or longer seasons."],
      ["How far is El Dorado airport?", "Chicó Norte is not close to El Dorado airport, which lies to the west of the city: allow 30 to 45 minutes by car depending on traffic."],
      ["How do I get to malls and business districts?", "The location connects to the Calle 100 financial district and Autopista Norte. Titan Plaza, on the west side of the city, is a 25 to 40 minute drive depending on traffic."],
      ["How do I book?", "Message us on WhatsApp with your arrival and departure dates and the number of guests. We’ll confirm availability and guide you through the booking."],
    ],

    finalEyebrow: "YOUR NEXT STAY STARTS HERE",
    finalTitle: "Find your place in Bogotá.",
    finalBody: "Share your dates and we’ll help you check available options at Tokyo Plus.",
    footerTagline: "A place to stay. A city to discover.",
    footerRights: "Tokyo Plus Bogotá. All rights reserved.",
    legal: ["Policies", "Data Processing", "Terms"],
  },
} as const;
