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

export type Locale = "es" | "en";

/**
 * Contactos autorizados por el cliente (SOP Pasos 1 y 7).
 * El número +1 787 434 3424 NO existe y quedó retirado del sitio.
 */
export const CONTACTS = {
  es: {
    phone: "573012489659",
    display: "+57 301 248 9659",
    email: "",
  },
  en: {
    phone: "573105638761",
    display: "+57 310 563 8761",
    email: "b.guilmartin@gmail.com",
  },
} as const;

/** WhatsApp de Hospitri (mostrado en el hero). */
export const HOSPITRI_WHATSAPP = {
  phone: "17872939927",
  display: "+1 (787) 293-9927",
} as const;

export const contactFor = (locale: Locale) => CONTACTS[locale];

export const SITE = {
  domain: "https://tokyobogotarentals.com",
  /** WhatsApp por defecto del sitio (español). */
  whatsapp: CONTACTS.es.phone,
  /** Ficha oficial de reserva del condominio 507 en Hospitri. */
  bookingUrl:
    "https://booking.hospitri.com/vacation/apartment-bogota-modern-studio-central-area-gym-north-chico-802566.html",
  legacy: "https://www.tokyoplusbogota.com",
} as const;

/**
 * Dirección física exacta confirmada por el cliente (bloque SOP de ubicación).
 * Se usa en la sección de ubicación, el pie y los enlaces a Google Maps.
 */
export const ADDRESS = {
  unit: "Tokyo Plus apto #507",
  street: "Cra 45 #85 #96, Chicó Norte",
  city: "Bogotá DC 110221",
  full: "Tokyo Plus apto #507, Cra 45 #85 #96, Chicó Norte, Bogotá DC 110221",
} as const;

/** Google Maps (GEO): búsqueda del predio y ruta hasta la dirección exacta. */
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS.full)}`;
export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS.full)}`;
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS.full)}&output=embed`;

/**
 * Reseñas reales entregadas por el cliente (Paso 6 SOP).
 * NO agregar reseñas inventadas ni enlaces/menciones a Airbnb.
 */
export const REVIEWS = [
  {
    name: "Cesar",
    location: "Barranquilla, Colombia",
    stars: 5,
    stayEs: "Estadía de varias noches",
    stayEn: "Stay of several nights",
    text: "El lugar es perfecto para dos personas, está dotado de absolutamente todo, no nos hizo falta nada para el aseo, para la cocina y para el entretenimiento, vale totalmente el precio que se paga por noche, el host fue muy amable y colaborador, la localización es perfecta porque queda cerca de la zona T y de muchas cosas en general, las instalaciones son muy decentes y no hay problemas de ruidos entre habitaciones. Si vengo a Bogotá de nuevo, volvería a quedarme aquí sin lugar a duda!",
    replyLabelEs: "",
    replyLabelEn: "",
    reply: "",
  },
  {
    name: "Andres",
    location: "",
    stars: 5,
    stayEs: "Estadía de una noche",
    stayEn: "One-night stay",
    text: "Un lugar muy bonito y adecuado con una ubicación perfecta",
    replyLabelEs: "",
    replyLabelEn: "",
    reply: "",
  },
] as const;

export const waLink = (message: string, locale: Locale = "es") =>
  `https://wa.me/${CONTACTS[locale].phone}?text=${encodeURIComponent(message)}`;

/** Alias de compatibilidad: mismo canal de WhatsApp por idioma. */
export const bookingWaLink = (message: string, locale: Locale = "es") =>
  `https://wa.me/${CONTACTS[locale].phone}?text=${encodeURIComponent(message)}`;

export const gallery = [
  {
    src: "images/galeria/galeria-estudio-01.webp",
    alt: "Apartamento tipo condominio amoblado en Tokyo Plus, Chicó Norte, Bogotá",
    altEn: "Furnished condo apartment at Tokyo Plus, North Chicó, Bogotá",
    caption: "Apartamento tipo condominio",
    captionEn: "Furnished condo apartment",
    body: "Interior amoblado en Tokyo Plus, Chicó Norte, Bogotá.",
    bodyEn: "Furnished interior at Tokyo Plus, North Chicó, Bogotá.",
  },
  {
    src: "images/galeria/galeria-estudio-02.webp",
    alt: "Interior de condominio amoblado en Tokyo Plus Bogotá, Chicó Norte",
    altEn: "Furnished condo interior at Tokyo Plus Bogotá, North Chicó",
    caption: "Apartamento tipo condominio",
    captionEn: "Furnished condo apartment",
    body: "Espacio equipado para estadías cortas o prolongadas.",
    bodyEn: "Equipped space for short or extended stays.",
  },
  {
    src: "images/galeria/galeria-estudio-03.webp",
    alt: "Condominio amoblado moderno en Tokyo Plus, Chicó Norte, Bogotá",
    altEn: "Modern furnished condo at Tokyo Plus, Chicó Norte, Bogotá",
    caption: "Apartamento tipo condominio",
    captionEn: "Furnished condo apartment",
    body: "Ambiente moderno y funcional para viajar o trabajar.",
    bodyEn: "Modern, functional space for travel or work.",
  },
  {
    src: "images/galeria/galeria-estudio-04.webp",
    alt: "Apartamento amoblado tipo condominio en Chicó Norte, Bogotá, Tokyo Plus",
    altEn: "Furnished condo apartment in North Chicó, Bogotá, Tokyo Plus",
    caption: "Apartamento tipo condominio",
    captionEn: "Furnished condo apartment",
    body: "Comodidad y privacidad en una ubicación estratégica.",
    bodyEn: "Comfort and privacy in a strategic location.",
  },
  {
    src: "images/galeria/galeria-estudio-05.webp",
    alt: "Condominio equipado en Tokyo Plus Bogotá para viajeros y estadías corporativas",
    altEn: "Equipped condo at Tokyo Plus Bogotá for travelers and corporate stays",
    caption: "Apartamento tipo condominio",
    captionEn: "Furnished condo apartment",
    body: "Ideal para viajeros de negocios, turistas y estadías largas.",
    bodyEn: "Ideal for business travelers, tourists and extended stays.",
  },
  {
    src: "images/galeria/galeria-estudio-06.webp",
    alt: "Apartamento tipo condominio amoblado en Bogotá, Tokyo Plus Chicó Norte",
    altEn: "Furnished condo apartment in Bogotá, Tokyo Plus North Chicó",
    caption: "Apartamento tipo condominio",
    captionEn: "Furnished condo apartment",
    body: "Diseño práctico con lo esencial para tu estadía en Bogotá.",
    bodyEn: "Practical design with the essentials for your Bogotá stay.",
  },
  {
    src: "images/galeria/galeria-areas-comunes-01.webp",
    alt: "Áreas comunes de Tokyo Plus en Chicó Norte, Bogotá",
    altEn: "Common areas at Tokyo Plus in North Chicó, Bogotá",
    caption: "Áreas comunes",
    captionEn: "Common areas",
    body: "Espacios compartidos del edificio para complementar tu estadía.",
    bodyEn: "Shared building spaces to complement your stay.",
  },
  {
    src: "images/galeria/galeria-areas-comunes-02.webp",
    alt: "Zona común del edificio Tokyo Plus en Chicó Norte, Bogotá",
    altEn: "Common area at Tokyo Plus building in Chicó Norte, Bogotá",
    caption: "Áreas comunes",
    captionEn: "Common areas",
    body: "Ambientes pensados para trabajar, descansar o recibir visitas.",
    bodyEn: "Spaces designed for work, rest or hosting visitors.",
  },
  {
    src: "images/galeria/galeria-areas-comunes-03.webp",
    alt: "Espacios comunes de Tokyo Plus Bogotá en Chicó Norte",
    altEn: "Shared spaces at Tokyo Plus Bogotá in North Chicó",
    caption: "Áreas comunes",
    captionEn: "Common areas",
    body: "Servicios del edificio en una ubicación conectada del norte de Bogotá.",
    bodyEn: "Building amenities in a connected North Bogotá location.",
  },
  {
    src: "images/galeria/galeria-areas-comunes-04.webp",
    alt: "Área común de Tokyo Plus, alojamiento en Chicó Norte, Bogotá",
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
    image: "images/amenities/coworking/coworking-sala-reunion-madera-tokyo-plus.webp",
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
    image: "images/amenities/gym/gimnasio-24-7-cintas-y-pesas-tokyo-plus.webp",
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
    image: "images/amenities/terraza/terraza-panoramica-vista-ciudad-bogota.webp",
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
    image: "images/amenities/recepcion/lobby-recepcion-luz-natural.webp",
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
    image: "images/apartamentos/apartamento-cocina-moderna-grifo-negro.webp",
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
    image: "images/apartamentos/apartamento-comedor-mesa-dos-sillas-bogota.webp",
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
    image: "images/entorno/vista-bogota-norte-desde-terraza-tokyo-plus.webp",
    altEs: "Vista del norte de Bogotá desde la terraza de Tokyo Plus, referencia para traslados en Chicó Norte",
    altEn: "View of northern Bogotá from the Tokyo Plus terrace, a reference point for transfers in Chicó Norte",
    blocksEs: [
      ["Traslado al aeropuerto", ["Chicó Norte está en el norte de Bogotá y El Dorado al occidente: calcula unos 45 minutos de trayecto según el tráfico."]],
      ["Movilidad urbana", ["La zona financiera de la Calle 100 y la Autopista Norte quedan cerca; pide referencias al equipo antes de salir."]],
    ],
    blocksEn: [
      ["Airport transfer", ["Chicó Norte is in the north of Bogotá and El Dorado airport lies to the west: allow about 45 minutes depending on traffic."]],
      ["Getting around the city", ["The Calle 100 business district and Autopista Norte are nearby; ask the team for directions before you leave."]],
    ],
  },
  {
    id: "servicio-de-aseo",
    titleEs: "Servicio de aseo y mantenimiento",
    titleEn: "Housekeeping and maintenance",
    intentEs: "Servicio de aseo para el condominio en Bogotá",
    intentEn: "Housekeeping for the furnished condominio in Bogotá",
    summaryEs: "Frecuencias, protocolos de ingreso y solicitudes internas para mantener tu unidad lista.",
    summaryEn: "Schedules, entry protocols and in-house requests to keep your unit ready.",
    scheduleEs: "Turnos programados",
    scheduleEn: "Scheduled shifts",
    image: "images/apartamentos/apartamento-bano-lavamanos-y-espejo.webp",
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
    image: "images/apartamentos/apartamento-cocina-lavadora-y-refrigerador.webp",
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
    image: "images/amenities/terraza/terraza-puertas-rojas-edificio-tokyo-plus.webp",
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

export const copy = {
  es: {
    announcement: "CONDOMINIO 507 · CHICÓ NORTE, BOGOTÁ",
    nav: ["El 507", "Amenidades", "Corporativo", "Guía Chicó", "Propietarios"],
    navApartamentos: "El 507",
    navCoworking: "Co-working",
    navGuias: "Guías del Huésped",
    navPropietarios: "Propietarios",
    reserve: "Reservar",
    langLabel: "Idioma",
    heroEyebrow: "TOKYO PLUS · APTO #507 · CHICÓ NORTE, BOGOTÁ",
    heroTitle: "Tokyo Plus – Condominio 507 amoblado en Bogotá",
    heroLead:
      "Condominio 507 amoblado con servicios para estadías cortas o extendidas en Chicó, norte de Bogotá, cerca de la Calle 100 y la Autopista Norte. Tokyo Condominio Bogotá es una opción práctica para viajes de negocios, turistas, estudiantes, visitas médicas, deportes y conciertos, con cocina equipada, coworking, gimnasio y terraza.",
    heroNote: "Alquiler por días o meses · unidad privada: condominio 507 de Tokyo Plus",
    heroPrimary: "Reserva ahora",
    heroSecondary: "Conocer el 507",
    heroCaption: "Tokyo Plus · Condominio 507 · Chicó Norte, Bogotá",
    bookingDirectMessage:
      "Hola, quiero reservar el condominio 507 de Tokyo Plus en Chicó, Bogotá. ¿Me confirman disponibilidad para mis fechas?",
    bookingTitle: "Consulta tu estadía",
    checkIn: "Llegada",
    checkOut: "Salida",
    guests: "Huéspedes",
    guestOptions: ["1 huésped", "2 huéspedes", "3 huéspedes", "4 huéspedes"],
    bookingNote: "La reserva se confirma en Hospitri. Si prefieres hablar con nosotros, escríbenos por WhatsApp.",
    bookingWaCta: "Reservar por WhatsApp",
    bookingWaMessage:
      "Hola, quiero reservar un condominio amoblado en Tokyo Plus, Chicó (Bogotá). ¿Me ayudan con la disponibilidad?",
    dateError: "La salida debe ser posterior a la llegada.",
    bookingMessage: (arrival: string, departure: string, guests: string) =>
      `Hola, quiero reservar en Tokyo Plus, Chicó (Bogotá). Llegada: ${arrival}. Salida: ${departure}. Huéspedes: ${guests}.`,


    showcaseBlocks: [
      {
        id: "estudio",
        eyebrow: "EL CONDOMINIO 507",
        title: "Un condominio amoblado, listo para llegar",
        body: "Apto #507 · Condominio amoblado de Tokyo Plus en Chicó Norte, Chapinero, Bogotá. 205 ft² (19 m²), 5.º piso con ascensor, unidad esquinera posterior.",
        items: [
          "Apto #507 · Cama queen con ropa de cama y almohadas",
          "Espejo de cuerpo entero y ventanal con luz natural",
          "Escritorio y silla para trabajar",
          "Wi-Fi de alta velocidad y TV con Netflix",
          "Caja fuerte y espacio de guardado",
        ],
        src: "images/507/aparta-studio-507-dormitorio-cama-queen.webp",
        srcSet: "images/507/aparta-studio-507-dormitorio-cama-queen-800w.webp 800w, images/507/aparta-studio-507-dormitorio-cama-queen.webp 1600w",
        sizes: "(min-width: 1024px) 50vw, 100vw",
        alt: "Dormitorio del condominio 507 con cama queen, espejo y ventanal en Tokyo Plus, Chicó Norte, Bogotá",
      },
      {
        id: "cocina",
        eyebrow: "COCINA EQUIPADA",
        title: "Cocina equipada para cocinar como en casa",
        body: "Cocina lineal con inducción, microondas, nevera y lavadora-secadora integrada: todo lo necesario para una estadía corta o un mes completo.",
        items: [
          "Inducción y campana extractora",
          "Microondas y nevera",
          "Lavadora-secadora todo en uno",
          "Lavaplatos con grifo negro",
          "Menaje y utensilios básicos",
          "Café clásico colombiano con 3 cafeteras: francesa, italiana y americana",
          "Jarra de agua purificada",
        ],
        src: "images/507/aparta-studio-507-cocina-equipada.webp",
        srcSet: "images/507/aparta-studio-507-cocina-equipada-800w.webp 800w, images/507/aparta-studio-507-cocina-equipada.webp 1600w",
        sizes: "(min-width: 1024px) 50vw, 100vw",
        alt: "Cocina equipada del condominio 507 con lavadora-secadora, nevera y microondas en Tokyo Plus, Bogotá",
      },
      {
        id: "comedor",
        eyebrow: "COMEDOR Y ESTAR",
        title: "Mesa para dos y un espacio que se adapta",
        body: "Comedor para dos junto a la cocina, con TV y espejo de cuerpo entero. Un solo ambiente bien resuelto para comer, trabajar y descansar.",
        items: [
          "Mesa redonda para dos personas",
          "TV con Netflix",
          "Espejo de cuerpo entero",
          "Iluminación cálida y luz natural",
          "Fruta fresca de bienvenida",
        ],
        src: "images/507/aparta-studio-507-comedor-dos-personas.webp",
        srcSet: "images/507/aparta-studio-507-comedor-dos-personas-800w.webp 800w, images/507/aparta-studio-507-comedor-dos-personas.webp 1600w",
        sizes: "(min-width: 1024px) 50vw, 100vw",
        alt: "Comedor para dos personas con mesa redonda, TV y espejo en el condominio 507, Chicó Norte, Bogotá",
      },
      {
        id: "recepcion",
        eyebrow: "RECEPCIÓN Y SERVICIOS",
        title: "Check-in acompañado y asistencia 24/7",
        body: "Lobby con recepción, sala de espera y acompañamiento del equipo Tokyo Plus. Check-in de 3:00 PM a 6:00 AM y asistencia durante toda la estadía.",
        items: [
          "Recepción y check-in acompañado",
          "Asistencia 24/7",
          "Sala de espera con sofá y sillón",
          "Coworking, gimnasio y terraza en el edificio",
          "Lavandería y parqueadero (cargo adicional)",
        ],
        src: "images/507/tokyo-plus-recepcion-lobby.webp",
        srcSet: "images/507/tokyo-plus-recepcion-lobby-800w.webp 800w, images/507/tokyo-plus-recepcion-lobby.webp 1600w",
        sizes: "(min-width: 1024px) 50vw, 100vw",
        alt: "Recepción y lobby de Tokyo Plus con sofá azul y sala de espera en Chicó Norte, Bogotá",
      },
      {
        id: "descanso",
        eyebrow: "DESCANSO",
        title: "Silencio, blackout y una cama queen",
        body: "Dormitorio con cortina blackout, cama queen y escritorio junto a la ventana. Luz y ruido bajo control para descansar después de un día en Bogotá.",
        items: [
          "Cortina blackout",
          "Cama queen con almohadas",
          "Escritorio con silla",
          "Ventanal con vista a la ciudad",
        ],
        src: "images/507/aparta-studio-507-dormitorio-blackout.webp",
        alt: "Dormitorio del condominio 507 con cama queen, cortina blackout y escritorio en Tokyo Plus, Bogotá",
      },
      {
        id: "gimnasio",
        eyebrow: "GIMNASIO",
        title: "Gimnasio equipado en el edificio",
        body: "Cintas, pesas, balones y zona funcional con vista a la ciudad y a las montañas. Disponible para los huéspedes del 507 dentro de Tokyo Plus.",
        items: [
          "Cinta de correr y bicicleta",
          "Pesas, barras y balones",
          "Zona funcional con ventanal",
          "Vista a la ciudad y las montañas",
          "Acceso para huéspedes del edificio",
        ],
        src: "images/507/tokyo-plus-gimnasio-equipado.webp",
        alt: "Gimnasio de Tokyo Plus con cinta de correr, pesas y vista a la ciudad en Chicó Norte, Bogotá",
      },
    ],

    conditionsEyebrow: "CONDICIONES",
    conditionsTitle: "Condiciones del condominio",
    conditionsBody: "Condiciones confirmadas del Apto #507 de Tokyo Plus.",
    conditionsItems: [
      "Máximo 2 adultos y un niño pequeño menor de 12 años",
      "Parqueadero en el lugar disponible por un cargo adicional",
    ],

    stripEyebrow: "MÁS FOTOS",
    stripTitle: "Lo que rodea al Apto #507",
    stripBody:
      "El coworking, la terraza y el entorno del edificio en Chicó Norte, Bogotá.",
    stripHint: "Pasa el cursor para detener la cinta.",

    factsEyebrow: "APTO #507 · CHICÓ NORTE · CHAPINERO · BOGOTÁ",
    factsTitle: "Ficha del condominio",
    factBlocks: [
      {
        id: "estudio",
        label: "El condominio",
        items: [
          "205 ft² (19 m²) · 5.º piso con ascensor · unidad esquinera posterior",
          "Cama queen, cocina moderna y comedor para dos",
          "Lavadora-secadora todo en uno y caja fuerte",
          "Wi-Fi de alta velocidad, escritorio integrado y TV con Netflix",
          "Flores y fruta fresca a la llegada",
          "A unos 45 min del aeropuerto El Dorado, según el tráfico",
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
      "Un condominio equipado, servicios de edificio y una ubicación que te deja cerca de todo, sin alejarte de ti mismo.",
    proofFacts: [
      ["Diseño", "Interiores inspirados en la serenidad japonesa."],
      ["Independencia", "Cocina privada y espacios propios."],
      ["Tranquilidad", "Asistencia y seguridad disponibles 24/7."],
    ],

    amenitiesEyebrow: "AMENIDADES TOKYO PLUS",
    amenitiesTitle: "La diferencia está en los detalles.",
    amenitiesBody:
      "Servicios reales del edificio, pensados para que tu día a día en Bogotá sea más sencillo.",

    apartmentsEyebrow: "EL CONDOMINIO 507",
    apartmentsTitle: "Un solo espacio: el 507.",
    apartmentsBody:
      "El condominio 507, con cocina equipada y servicios de edificio. Consulta y reserva directo.",
    viewApartment: "Ver el 507",
    bookDirect: "Reservar directo",
    galleryEyebrow: "GALERÍA",
    galleryTitle: "Conoce el espacio",
    galleryBody: "Fotos reales del condominio 507 y las áreas comunes de Tokyo Plus en Chicó Norte, Bogotá.",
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
      "Chicó Norte es un sector del norte de Bogotá, en la localidad de Chapinero, a unos 45 minutos del aeropuerto El Dorado. Tokyo Plus está cerca de la Calle 104 y la Autopista Norte, con restaurantes, cafés, parques y la zona financiera de la Calle 100 a mano.",
    locationPoints: [
      "Chicó Norte · sector del norte de Bogotá, Calle 104 y Autopista Norte",
      "Zona financiera y de negocios de la Calle 100",
      "Restaurantes, cafés y parques del sector",
      "Aeropuerto El Dorado: unos 45 minutos en carro",
    ],
    guideTitle: "Guía del barrio",
    guide: [
      ["Cómo llegar", "El aeropuerto El Dorado queda al occidente de la ciudad: calcula unos 45 minutos en carro según el tráfico."],
      ["Compras y planes", "A Titán Plaza, al occidente de Bogotá, el trayecto en carro toma entre 25 y 40 minutos según el tráfico."],
      ["Estadías largas", "El condominio 507 por meses es una opción para proyectos, trabajo remoto y temporadas en la ciudad."],
    ],

    trustEyebrow: "PRUEBA CON HECHOS",
    trustTitle: "Lo que puedes comprobar antes de reservar.",
    trustBody:
      "Fotografías reales de los espacios, servicios del edificio y un equipo que responde por WhatsApp.",
    trustDirect: "Reservar directo",

    reviewsEyebrow: "RESEÑAS",
    reviewsTitle: "Lo que dicen nuestros huéspedes.",
    reviewsBody: "Experiencias reales de quienes se hospedaron en el Apto #507.",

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
    hubTitle: "Guías prácticas de tu condominio en Bogotá",
    hubBody:
      "Explicamos el uso de cada elemento y servicio en pasos cortos, con la misma calma y claridad que guían el diseño de Tokyo Plus. Todo se resuelve aquí y vuelve al bloque del 507.",
    hubBack: "Volver al condominio 507",
    hubStep: "Paso",
    hubRelated: "Cómo se explica cada servicio",
    hubLegalTitle: "Políticas y términos locales",
    hubLegalBody:
      "Las condiciones de estadía, el tratamiento de datos y los términos de uso se atienden directamente con el equipo Tokyo Plus, sin redirigir a otros sitios.",
    hubLegalNote: "Solicitar información",

    faqEyebrow: "PREGUNTAS FRECUENTES",
    faqTitle: "Lo que más nos preguntan.",
    faqBody: "Resolvemos las dudas de quien busca un condominio amoblado y de quienes lo reservan por días o por meses.",
    faq: [
      ["¿Tokyo Plus es un apartahotel o un hotel boutique?", "Es un condominio amoblado: una unidad privada con cocina equipada y servicios de edificio, con la privacidad de un espacio propio en lugar de una habitación de hotel boutique."],
      ["¿Puedo reservar el Apto #507 por meses?", "Sí. Manejamos estadías cortas y también el Apto #507 por meses para proyectos, trabajo remoto o temporadas largas. Escríbenos por WhatsApp al +57 301 248 9659 para confirmar disponibilidad."],
      ["¿Dónde queda el Apto #507 de Tokyo Plus?", "En Chicó Norte, un sector del norte de Bogotá (localidad de Chapinero): Tokyo Plus Apto #507, Cra 45 #85 #96, cerca de la Calle 100 y la Autopista Norte."],
      ["¿Hay parqueadero en Tokyo Plus?", "Sí. El edificio cuenta con parqueadero disponible por un costo adicional."],
      ["¿Cuántas personas se hospedan en el Apto #507?", "Máximo 2 adultos y un niño menor de 12 años."],
      ["¿Qué tan cerca está del aeropuerto El Dorado?", "Chicó Norte es un sector del norte de Bogotá y el aeropuerto El Dorado está al occidente de la ciudad: calcula unos 45 minutos en carro según el tráfico."],
      ["¿Cómo me muevo a centros comerciales y zonas de negocios?", "La ubicación conecta con la zona financiera de la Calle 100 y los ejes de la Autopista Norte. A Titán Plaza, al occidente de la ciudad, el trayecto en carro toma entre 25 y 40 minutos según el tráfico."],
      ["¿Cómo hago la reserva?", "Reserva directa en WWW.TOKYOBOGOTARENTALS.COM o en la ficha de Hospitri. También puedes escribir por WhatsApp al +57 301 248 9659 con tus fechas de llegada y salida y el número de huéspedes."],
    ],

    contactsEyebrow: "CONTACTOS",
    contactsTitle: "Habla con el anfitrión.",
    contactsBody: "¿Preguntas o requisitos especiales? Escríbenos antes de tu llegada o durante tu estadía.",
    finalEyebrow: "TU PRÓXIMA ESTADÍA EMPIEZA AQUÍ",
    finalTitle: "Reserva el condominio 507 en Bogotá.",
    finalBody: "Cuéntanos tus fechas y te confirmamos disponibilidad del condominio 507 de Tokyo Plus.",
    footerTagline: "Un lugar para estar. Una ciudad para descubrir.",
    footerRights: "Tokyo Plus Bogotá. Todos los derechos reservados.",
    legal: ["Políticas", "Tratamiento de Datos", "Términos"],
  },
  en: {
    announcement: "CONDOMINIO 507 · CHICÓ NORTE, BOGOTÁ",
    nav: ["Condo 507", "Amenities", "Corporate", "Chicó Guide", "Owners"],
    navApartamentos: "Condo 507",
    navCoworking: "Co-working",
    navGuias: "Guest Guides",
    navPropietarios: "Owners",
    reserve: "Book now",
    langLabel: "Language",
    heroEyebrow: "TOKYO PLUS · APT #507 · CHICÓ NORTE, BOGOTÁ",
    heroTitle: "Tokyo Plus – Furnished Condominio 507 in Bogotá",
    heroLead:
      "Furnished condo 507 with services for short or extended stays in Chicó, north Bogotá, near Calle 100 and Autopista Norte. Tokyo Condominio Bogotá is a practical option for business trips, tourists, students, medical visits, sports and concerts, with equipped kitchen, coworking, gym and terrace.",
    heroNote: "Daily or monthly stays · private unit: Tokyo Plus condominio 507",
    heroPrimary: "Book now",
    heroSecondary: "See condo 507",
    heroCaption: "Tokyo Plus · Condominio 507 · Chicó Norte, Bogotá",
    bookingDirectMessage:
      "Hi, I'd like to book Tokyo Plus condominio 507 in Chicó, Bogotá. Could you confirm availability for my dates?",
    bookingTitle: "Plan your stay",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Guests",
    guestOptions: ["1 guest", "2 guests", "3 guests", "4 guests"],
    bookingNote: "Bookings are confirmed on Hospitri. If you prefer to talk to us, message us on WhatsApp.",
    bookingWaCta: "Book on WhatsApp",
    bookingWaMessage:
      "Hi, I'd like to book a furnished condo at Tokyo Plus, Chicó (Bogotá). Could you help me with availability?",
    dateError: "Check-out must be after check-in.",
    bookingMessage: (arrival: string, departure: string, guests: string) =>
      `Hi, I'd like to book at Tokyo Plus, Chicó (Bogotá). Check-in: ${arrival}. Check-out: ${departure}. Guests: ${guests}.`,


    showcaseBlocks: [
      {
        id: "estudio",
        eyebrow: "CONDOMINIO 507",
        title: "A furnished condominio, ready to move in",
        body: "Apt #507 · Furnished condominio at Tokyo Plus in Chicó Norte, Chapinero, Bogotá. 205 ft² (19 m²), 5th floor with elevator, rear corner unit.",
        items: [
          "Queen bed with linens and pillows",
          "Full-length mirror and a window with natural light",
          "Desk and chair for working",
          "High-speed Wi-Fi and TV with Netflix",
          "Safe and storage space",
        ],
        src: "images/507/aparta-studio-507-dormitorio-cama-queen.webp",
        srcSet: "images/507/aparta-studio-507-dormitorio-cama-queen-800w.webp 800w, images/507/aparta-studio-507-dormitorio-cama-queen.webp 1600w",
        sizes: "(min-width: 1024px) 50vw, 100vw",
        alt: "Bedroom of condominio 507 with a queen bed, mirror and window at Tokyo Plus, Chicó Norte, Bogotá",
      },
      {
        id: "cocina",
        eyebrow: "EQUIPPED KITCHEN",
        title: "An equipped kitchen to cook like at home",
        body: "Linear kitchen with induction cooktop, microwave, fridge and a built-in washer-dryer: everything you need for a short stay or a full month.",
        items: [
          "Induction cooktop and extractor hood",
          "Microwave and fridge",
          "All-in-one washer-dryer",
          "Sink with black faucet",
          "Basic cookware and utensils",
          "Classic Colombian coffee with 3 coffee makers: French, Italian and American",
          "Purified water pitcher",
        ],
        src: "images/507/aparta-studio-507-cocina-equipada.webp",
        srcSet: "images/507/aparta-studio-507-cocina-equipada-800w.webp 800w, images/507/aparta-studio-507-cocina-equipada.webp 1600w",
        sizes: "(min-width: 1024px) 50vw, 100vw",
        alt: "Equipped kitchen of condominio 507 with washer-dryer, fridge and microwave at Tokyo Plus, Bogotá",
      },
      {
        id: "comedor",
        eyebrow: "DINING AND LIVING",
        title: "A table for two and a space that adapts",
        body: "Dining for two next to the kitchen, with a TV and a full-length mirror. One well-resolved space to eat, work and rest.",
        items: [
          "Round table for two",
          "TV with Netflix",
          "Full-length mirror",
          "Warm lighting and natural light",
          "Fresh welcome fruit",
        ],
        src: "images/507/aparta-studio-507-comedor-dos-personas.webp",
        srcSet: "images/507/aparta-studio-507-comedor-dos-personas-800w.webp 800w, images/507/aparta-studio-507-comedor-dos-personas.webp 1600w",
        sizes: "(min-width: 1024px) 50vw, 100vw",
        alt: "Dining area for two with a round table, TV and mirror in condominio 507, Chicó Norte, Bogotá",
      },
      {
        id: "recepcion",
        eyebrow: "RECEPTION AND SERVICES",
        title: "Assisted check-in and 24/7 support",
        body: "Lobby with reception, waiting area and support from the Tokyo Plus team. Check-in from 3:00 PM to 6:00 AM and assistance throughout your stay.",
        items: [
          "Reception and assisted check-in",
          "24/7 assistance",
          "Waiting area with sofa and armchair",
          "Coworking, gym and terrace in the building",
          "Laundry and parking (additional fee)",
        ],
        src: "images/507/tokyo-plus-recepcion-lobby.webp",
        srcSet: "images/507/tokyo-plus-recepcion-lobby-800w.webp 800w, images/507/tokyo-plus-recepcion-lobby.webp 1600w",
        sizes: "(min-width: 1024px) 50vw, 100vw",
        alt: "Tokyo Plus reception and lobby with a blue sofa and waiting area in Chicó Norte, Bogotá",
      },
      {
        id: "descanso",
        eyebrow: "REST",
        title: "Quiet, blackout and a queen bed",
        body: "Bedroom with a blackout blind, queen bed and a desk by the window. Light and noise under control to rest after a day in Bogotá.",
        items: [
          "Blackout blind",
          "Queen bed with pillows",
          "Desk with chair",
          "Window with city view",
        ],
        src: "images/507/aparta-studio-507-dormitorio-blackout.webp",
        alt: "Bedroom of condominio 507 with a queen bed, blackout blind and desk at Tokyo Plus, Bogotá",
      },
      {
        id: "gimnasio",
        eyebrow: "GYM",
        title: "A fully equipped gym in the building",
        body: "Treadmills, weights, balls and a functional area with views of the city and the mountains. Available to guests of condominio 507 at Tokyo Plus.",
        items: [
          "Treadmill and bike",
          "Weights, bars and balls",
          "Functional area with window",
          "City and mountain views",
          "Access for building guests",
        ],
        src: "images/507/tokyo-plus-gimnasio-equipado.webp",
        alt: "Tokyo Plus gym with treadmill, weights and city views in Chicó Norte, Bogotá",
      },
    ],

    conditionsEyebrow: "CONDITIONS",
    conditionsTitle: "Condominio conditions",
    conditionsBody: "Confirmed conditions for Apt #507 at Tokyo Plus.",
    conditionsItems: [
      "2 adults maximum and a small child under 12",
      "Onsite parking available for an additional fee",
    ],

    stripEyebrow: "MORE PHOTOS",
    stripTitle: "What surrounds Apt #507",
    stripBody:
      "The coworking room, the terrace and the surroundings of the building in Chicó Norte, Bogotá.",
    stripHint: "Hover to pause the strip.",

    factsEyebrow: "APT #507 · CHICÓ NORTE · CHAPINERO · BOGOTÁ",
    factsTitle: "Condo facts",
    factBlocks: [
      {
        id: "estudio",
        label: "The condo",
        items: [
          "205 ft² (19 m²) · 5th floor with elevator · rear corner unit",
          "Queen bed, modern kitchen and dining for two",
          "All-in-one washer-dryer and in-room safe",
          "High-speed Wi-Fi, built-in desk and TV with Netflix",
          "Flowers and fresh fruit on arrival",
          "About 45 min from El Dorado airport, depending on traffic",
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
      "One equipped condominio, building services and a location that keeps you close to everything without losing your calm.",
    proofFacts: [
      ["Design", "Interiors inspired by Japanese calm."],
      ["Independence", "A private kitchen and your own space."],
      ["Peace of mind", "Assistance and security available 24/7."],
    ],

    amenitiesEyebrow: "TOKYO PLUS AMENITIES",
    amenitiesTitle: "The difference is in the details.",
    amenitiesBody: "Real building services designed to make every day in Bogotá easier.",

    apartmentsEyebrow: "THE CONDOMINIO 507",
    apartmentsTitle: "One space: condo 507.",
    apartmentsBody:
      "Condominio 507 with equipped kitchen and building services. Check and book direct.",
    viewApartment: "See condo 507",
    bookDirect: "Book direct",
    galleryEyebrow: "GALLERY",
    galleryTitle: "See the space",
    galleryBody: "Real photos of condominio 507 and the common areas at Tokyo Plus in Chicó Norte, Bogotá.",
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
      "Chicó Norte is a district in the north of Bogotá, in the Chapinero locality, about 45 minutes from El Dorado airport. Tokyo Plus sits near Calle 104 and Autopista Norte, with restaurants, cafés, parks and the Calle 100 business district close by.",
    locationPoints: [
      "Chicó Norte · a district in the north of Bogotá, Calle 104 and Autopista Norte",
      "Calle 100 financial and business district",
      "Restaurants, cafés and parks in the area",
      "El Dorado airport: about 45 minutes by car",
    ],
    guideTitle: "Neighbourhood guide",
    guide: [
      ["Getting here", "El Dorado airport is on the west side of the city: allow about 45 minutes by car depending on traffic."],
      ["Shopping and plans", "Titan Plaza is on the west side of Bogotá, a 25 to 40 minute drive depending on traffic."],
      ["Longer stays", "Condominio 507 by the month is an option for projects, remote work and longer seasons in the city."],
    ],

    trustEyebrow: "PROOF YOU CAN CHECK",
    trustTitle: "What you can verify before booking.",
    trustBody:
      "Real photographs of the spaces, building services and a team that answers on WhatsApp.",
    trustDirect: "Book direct",

    reviewsEyebrow: "REVIEWS",
    reviewsTitle: "What our guests say.",
    reviewsBody: "Real experiences from guests who stayed at Apt #507.",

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
    hubTitle: "Practical guides for your condominio in Bogotá",
    hubBody:
      "We explain how to use every item and service in short steps, with the same calm and clarity that guide Tokyo Plus design. Everything stays here and returns to the condo 507 block.",
    hubBack: "Back to condo 507",
    hubStep: "Step",
    hubRelated: "How each service is explained",
    hubLegalTitle: "Local policies and terms",
    hubLegalBody:
      "Stay conditions, data processing and terms of use are handled directly with the Tokyo Plus team, without redirecting to other sites.",
    hubLegalNote: "Ask for information",

    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqTitle: "What guests ask us most.",
    faqBody: "Answers for anyone looking for a furnished condominio, whether by the day or by the month.",
    faq: [
      ["Is Tokyo Plus an apart-hotel or a boutique hotel?", "It is one furnished condo: a private unit with an equipped kitchen and building services, with the privacy of your own space instead of a boutique hotel room."],
      ["Can I book Apt #507 by the month?", "Yes. We host short stays and Apt #507 by the month for projects, remote work or longer seasons. Message us on WhatsApp at +57 310 563 8761 to confirm availability."],
      ["Where exactly is Apt #507 at Tokyo Plus?", "In Chicó Norte, a district in the north of Bogotá (Chapinero locality): Tokyo Plus Apt #507, Cra 45 #85 #96, close to Calle 100 and Autopista Norte."],
      ["Is there parking at Tokyo Plus?", "Yes. Onsite parking is available in the building for an additional fee."],
      ["How many guests can stay in Apt #507?", "2 adults maximum and a small child under 12."],
      ["How far is El Dorado airport?", "Chicó Norte is a district in the north of Bogotá and El Dorado airport is on the west side of the city: allow about 45 minutes by car depending on traffic."],
      ["How do I get to malls and business districts?", "The location connects to the Calle 100 financial district and Autopista Norte. Titan Plaza, on the west side of the city, is a 25 to 40 minute drive depending on traffic."],
      ["How do I book?", "Book direct at WWW.TOKYOBOGOTARENTALS.COM or through the Hospitri listing. You can also message us on WhatsApp at +57 310 563 8761 with your arrival and departure dates and the number of guests."],
    ],

    contactsEyebrow: "CONTACTS",
    contactsTitle: "Talk to the host.",
    contactsBody: "Questions or special requirements? Message us before your arrival or during your stay.",
    finalEyebrow: "YOUR NEXT STAY STARTS HERE",
    finalTitle: "Book condominio 507 in Bogotá.",
    finalBody: "Tell us your dates and we will confirm availability for Tokyo Plus condominio 507.",
    footerTagline: "A place to stay. A city to discover.",
    footerRights: "Tokyo Plus Bogotá. All rights reserved.",
    legal: ["Policies", "Data Processing", "Terms"],
  },
} as const;
