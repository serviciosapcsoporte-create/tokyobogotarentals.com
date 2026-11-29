"""APC-008 · Genera las 9 subpáginas operativas de Tokyo Plus Bogotá.

Rutas: /apartamentos, /co-working, /desayunos, /instructivos, /transporte,
/aseos, /lava-y-seca, /politicas, /propietarios.

Cada HTML es estático, usa /css/site.css y tiene H1 único, H2/H3, FAQ,
JSON-LD, canonical, OG y enlaces internos. Idempotente.
"""
import json
import os
import sys

sys.stdout.reconfigure(encoding="utf-8")

BASE = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008"
SITE = os.path.join(BASE, "tokyo-plus-site")
PUBLIC = os.path.join(SITE, "public")
DOMAIN = "https://tokyobogotarentals.com"
WA = "https://wa.me/573022231908"

PAGINAS = [
    {
        "slug": "apartamentos", "nav": "Apartamentos",
        "title": "Apartamentos amoblados en Bogotá | Tokyo Plus Chicó",
        "desc": "Apartamentos amoblados en Bogotá para estadías por días o por meses. Cocina equipada, terraza, coworking y gimnasio en Chicó Norte. Consulta disponibilidad.",
        "h1": "Apartamentos amoblados en Bogotá para sentirte en casa",
        "eyebrow": "COLECCIÓN TOKYO PLUS",
        "lead": "Estudios y apartamentos con cocina equipada, luz natural y servicios de edificio en Chicó Norte. Compara y consulta disponibilidad directa.",
        "image": "/images/apartamentos/apartamento-estudio-cocina-y-comedor.webp", "w": 1200, "h": 800,
        "alt": "Estudio amoblado con cocina y comedor en Tokyo Plus, Chicó Norte Bogotá",
        "blocks": [
            ("Estudios y apartamentos", "Unidades compactas con cocina equipada, baño privado y espacios pensados para estadías cortas o largas.", [
                "Revisa la unidad que mejor se ajuste a tus fechas.",
                "Escríbenos por WhatsApp con llegada, salida y número de huéspedes.",
            ]),
            ("Amenidades incluidas", "Wi-Fi de alta velocidad, co-working, gimnasio 24/7, terraza panorámica y asistencia permanente.", [
                "Todas las unidades tienen cocina equipada.",
                "El acceso a amenidades está incluido en la estadía.",
            ]),
            ("Reserva directa", "Sin intermediarios: confirmamos disponibilidad y te acompañamos en el proceso.", [
                "Comparte tus fechas por WhatsApp.",
                "Recibe la confirmación y las indicaciones de ingreso.",
            ]),
        ],
        "faq": [
            ("¿Son apartamentos amoblados?", "Sí. Incluyen cocina equipada, mobiliario y servicios del edificio."),
            ("¿Puedo reservar por meses?", "Sí. Consultamos disponibilidad para estadías largas y trabajo remoto."),
            ("¿Cómo reservo?", "Escríbenos por WhatsApp con tus fechas y número de huéspedes."),
        ],
    },
    {
        "slug": "co-working", "nav": "Co-working",
        "title": "Co-working en Chicó Norte para huéspedes | Tokyo Plus",
        "desc": "Salas de co-working en Chicó Norte, Bogotá, dentro de Tokyo Plus. Mesa de trabajo, juntas y Wi-Fi de alta velocidad para huéspedes. Consulta disponibilidad.",
        "h1": "Co-working en Chicó Norte, sin salir de tu apartamento",
        "eyebrow": "TRABAJA DESDE TOKYO PLUS",
        "lead": "Espacios de trabajo y reuniones con luz natural, a pocos pasos de tu unidad y de la zona financiera de la Calle 100.",
        "image": "/images/amenities/coworking/coworking-sala-reunion-madera-tokyo-plus.webp", "w": 1200, "h": 800,
        "alt": "Sala de co-working con mesa de madera en Tokyo Plus Bogotá",
        "blocks": [
            ("Sala de juntas", "Mesa amplia y pantalla para reuniones de trabajo con tu equipo o clientes.", [
                "Coordina el uso del espacio con el equipo de asistencia.",
                "Conecta tus equipos al Wi-Fi de alta velocidad.",
            ]),
            ("Espacio colaborativo", "Un lugar tranquilo para enfocarte durante tu estadía en Bogotá.", [
                "Lleva tu portátil y disfruta de luz natural.",
                "Respeta los horarios compartidos con otros huéspedes.",
            ]),
        ],
        "faq": [
            ("¿Está incluido para huéspedes?", "Sí, las salas de co-working son parte de las amenidades del edificio."),
            ("¿Hay Wi-Fi?", "Sí, alta velocidad en todo el edificio."),
            ("¿Cómo reservo el espacio?", "Consulta disponibilidad con el equipo por WhatsApp."),
        ],
    },
    {
        "slug": "desayunos", "nav": "Desayunos",
        "title": "Desayunos en apartamento amoblado Bogotá | Tokyo Plus",
        "desc": "Desayunos para huéspedes en Tokyo Plus, Chicó Norte, Bogotá: opciones matinales, horarios coordinados y entrega en tu unidad. Consulta ya por WhatsApp.",
        "h1": "Desayunos en tu apartamento de Bogotá",
        "eyebrow": "GUÍA DEL HUÉSPED",
        "lead": "Empieza el día sin salir del edificio: revisa las opciones disponibles y coordina el horario con el equipo de asistencia.",
        "image": "/images/apartamentos/apartamento-comedor-mesa-dos-sillas-bogota.webp", "w": 1200, "h": 800,
        "alt": "Comedor con mesa para dos en apartamento amoblado Tokyo Plus",
        "blocks": [
            ("Cómo coordinar tu desayuno", "La noche anterior puedes revisar las opciones y confirmar tu horario.", [
                "Revisa las opciones disponibles.",
                "Indica tu horario y preferencias al equipo.",
                "Confirma la entrega en recepción o en la unidad según disponibilidad.",
            ]),
        ],
        "faq": [
            ("¿Hay desayuno incluido?", "Las opciones y condiciones se consultan con el equipo según tu reserva."),
            ("¿Puedo elegir el horario?", "Sí, sujeto a la programación del edificio."),
            ("¿Cómo lo pido?", "Escríbenos por WhatsApp desde tu unidad."),
        ],
    },
    {
        "slug": "instructivos", "nav": "Instructivos",
        "title": "Instructivos de apartamentos en Bogotá | Tokyo Plus",
        "desc": "Instructivos paso a paso para usar la lavadora, la estufa de inducción y los servicios del apartamento en Tokyo Plus, Bogotá. Ver guías con el equipo local.",
        "h1": "Instructivos para usar tu apartamento en Bogotá",
        "eyebrow": "GUÍAS PRÁCTICAS",
        "lead": "Explicamos cada elemento y servicio en pasos cortos, con la misma claridad que guía el diseño de Tokyo Plus.",
        "image": "/images/apartamentos/apartamento-cocina-moderna-grifo-negro.webp", "w": 1200, "h": 800,
        "alt": "Cocina con estufa de inducción en apartamento de Tokyo Plus Bogotá",
        "blocks": [
            ("Lavadora del apartamento", "Programa y cuida tus prendas sin salir de la unidad.", [
                "Abre la tapa y revisa que no queden objetos en el tambor.",
                "Selecciona el programa según el tipo de prenda y añade detergente.",
                "Al terminar, retira la ropa y deja la tapa abierta para ventilación.",
            ]),
            ("Estufa de inducción", "La superficie no se calienta sola: funciona con baterías de cocina compatibles.", [
                "Coloca la sartén o la olla sobre la zona marcada antes de encender.",
                "Ajusta el nivel de potencia con el control táctil.",
                "Apaga la zona y retira la batería de cocina cuando termines.",
            ]),
        ],
        "faq": [
            ("¿Dónde están los videos?", "Estas guías están en texto dentro de tu web local, sin depender de enlaces externos."),
            ("¿Puedo pedir ayuda?", "Sí, el equipo responde por WhatsApp."),
            ("¿Qué hago si un equipo falla?", "Reporta el caso por WhatsApp con tu número de unidad."),
        ],
    },
    {
        "slug": "transporte", "nav": "Transporte",
        "title": "Guía de transporte en Chicó Norte, Bogotá | Tokyo Plus",
        "desc": "Guía de transporte desde Chicó Norte, Bogotá: traslados al aeropuerto El Dorado, puntos de recogida y movilidad hacia la Calle 100. Guía local. Consulta ya.",
        "h1": "Transporte y traslados desde Chicó Norte",
        "eyebrow": "GUÍA DEL HUÉSPED",
        "lead": "Organiza tu llegada y tus recorridos por la ciudad con referencias claras desde el edificio.",
        "image": "/images/entorno/vista-bogota-norte-desde-terraza-tokyo-plus.webp", "w": 1400, "h": 933,
        "alt": "Vista del norte de Bogotá desde la terraza de Tokyo Plus",
        "blocks": [
            ("Traslado al aeropuerto", "El aeropuerto El Dorado queda al occidente de la ciudad.", [
                "Chicó Norte está al nororiente de Bogotá.",
                "Calcula entre 30 y 45 minutos en carro según el tráfico.",
                "Coordina tu traslado con el equipo antes de salir.",
            ]),
            ("Movilidad urbana", "La zona financiera de la Calle 100 y la Autopista Norte quedan cerca.", [
                "Pide referencias de ruta al equipo.",
                "Define puntos de recogida antes de cada salida.",
            ]),
        ],
        "faq": [
            ("¿Qué tan lejos está el aeropuerto?", "Entre 30 y 45 minutos en carro según el tráfico."),
            ("¿Hay transporte programado?", "Se coordina bajo reserva previa con el equipo."),
            ("¿Cómo llego a la Calle 100?", "Pide indicaciones al equipo desde recepción."),
        ],
    },
    {
        "slug": "aseos", "nav": "Aseos",
        "title": "Servicio de aseo en apartamento Bogotá | Tokyo Plus",
        "desc": "Servicio de aseo para apartamentos amoblados en Bogotá: limpieza programada, reposición de insumos y protocolos de ingreso en Tokyo Plus. Solicítalo ya.",
        "h1": "Servicio de aseo y mantenimiento de tu unidad",
        "eyebrow": "GUÍA DEL HUÉSPED",
        "lead": "Mantén tu apartamento listo con frecuencias, protocolos de ingreso y solicitudes internas claras.",
        "image": "/images/apartamentos/apartamento-cocina-equipada-bano-completo-bogota.webp", "w": 1200, "h": 800,
        "alt": "Cocina equipada y baño completo en apartamento Tokyo Plus Bogotá",
        "blocks": [
            ("Cómo pedir una reposición", "Escribe al equipo con tu número de unidad y el insumo que necesitas.", [
                "Identifica el producto o insumo requerido.",
                "Envía el mensaje por WhatsApp.",
                "Confirma el horario de entrega.",
            ]),
            ("Protocolo de ingreso", "El equipo coordina el horario y confirma la entrada antes de acceder.", [
                "Acuerda un horario conveniente.",
                "Recibe la confirmación antes de la visita.",
            ]),
        ],
        "faq": [
            ("¿El aseo está incluido?", "La frecuencia se define según el tipo de estadía y se consulta con el equipo."),
            ("¿Puedo pedir reposición de insumos?", "Sí, por WhatsApp con tu número de unidad."),
            ("¿Cómo se autoriza el ingreso?", "El equipo confirma el horario antes de entrar."),
        ],
    },
    {
        "slug": "lava-y-seca", "nav": "Lava y seca",
        "title": "Guía de lava y seca en apartamento Bogotá | Tokyo Plus",
        "desc": "Guía de lava y seca en Tokyo Plus, Bogotá: condiciones de entrega, cuidado de prendas y tiempos estimados de devolución para huéspedes. Consulta disponibilidad.",
        "h1": "Lava y seca: lavandería durante tu estadía",
        "eyebrow": "GUÍA DEL HUÉSPED",
        "lead": "Separa, identifica y entrega tus prendas con tiempos estimados claros, sin depender de servicios externos.",
        "image": "/images/apartamentos/apartamento-cocina-lavadora-y-refrigerador.webp", "w": 1200, "h": 900,
        "alt": "Lavadora y refrigerador en cocina de apartamento Tokyo Plus Bogotá",
        "blocks": [
            ("Entrega", "Prepara la bolsa y regístrala en recepción.", [
                "Separa las prendas delicadas.",
                "Identifica tu unidad y entrega la bolsa en recepción.",
            ]),
            ("Devolución", "Confirma el tiempo estimado y revisa tus prendas al recibirlas.", [
                "Pregunta el tiempo estimado al equipo.",
                "Revisa las prendas al recibir la bolsa.",
            ]),
        ],
        "faq": [
            ("¿Dónde entrego la ropa?", "En recepción, con tu unidad identificada."),
            ("¿Cuánto tarda?", "El tiempo estimado se confirma con el equipo según la carga."),
            ("¿Cómo lo solicito?", "Por WhatsApp o en recepción."),
        ],
    },
    {
        "slug": "politicas", "nav": "Políticas",
        "title": "Políticas de estadía y tratamiento de datos | Tokyo Plus",
        "desc": "Políticas de estadía, tratamiento de datos y términos de uso de Tokyo Plus Bogotá. Información clara y gestionada directamente con el equipo. Consulta directa.",
        "h1": "Políticas y términos de tu estadía en Tokyo Plus",
        "eyebrow": "INFORMACIÓN LEGAL LOCAL",
        "lead": "Las condiciones de estadía, el tratamiento de datos y los términos de uso se atienden directamente con el equipo Tokyo Plus.",
        "image": "/images/amenities/recepcion/lobby-recepcion-luz-natural.webp", "w": 1200, "h": 800,
        "alt": "Recepción iluminada de Tokyo Plus Bogotá",
        "blocks": [
            ("Políticas de estadía", "Condiciones de ingreso, permanencia y salida de la unidad.", [
                "Las condiciones se confirman al reservar.",
                "Cualquier cambio se coordina con el equipo por WhatsApp.",
            ]),
            ("Tratamiento de datos", "Tus datos se usan para gestionar la reserva y la estadía.", [
                "Solicita información sobre el tratamiento de tus datos al equipo.",
                "Pide la eliminación o corrección cuando aplique.",
            ]),
            ("Términos de uso", "Uso de amenidades, espacios comunes y servicios del edificio.", [
                "Respeta los espacios compartidos y los horarios.",
                "Reporta incidentes al equipo desde tu unidad.",
            ]),
        ],
        "faq": [
            ("¿Dónde consulto una política concreta?", "Escríbenos por WhatsApp y te la explicamos antes de reservar."),
            ("¿Cómo solicito cambios?", "Se coordinan directamente con el equipo."),
            ("¿Hay enlaces legales externos?", "No: toda la información se gestiona dentro de este sitio."),
        ],
    },
    {
        "slug": "propietarios", "nav": "Propietarios",
        "title": "Área de propietarios y gestión patrimonial | Tokyo Plus",
        "desc": "Área de propietarios de Tokyo Plus Bogotá: administración de unidades, gestión patrimonial y estadías corporativas. Consulta directa con el equipo ya.",
        "h1": "Área de propietarios y gestión patrimonial",
        "eyebrow": "PROPIETARIOS Y EMPRESAS",
        "lead": " Administración de unidades con el respaldo del equipo Tokyo Plus y soluciones para estadías corporativas en Bogotá.",
        "image": "/images/amenities/terraza/terraza-mobiliario-urbano-tokyo-plus.webp", "w": 1200, "h": 800,
        "alt": "Terraza de Tokyo Plus con mobiliario urbano en Chicó Norte, Bogotá",
        "blocks": [
            ("Gestión de unidades", "Administración y seguimiento de tu apartamento en Chicó Norte.", [
                "Comparte el número de unidad y tus objetivos.",
                "Coordina el plan de gestión con el equipo.",
            ]),
            ("Estadías corporativas", "Facturación, convenios y estancias largas para equipos que viajan a Bogotá.", [
                "Cuéntanos el tamaño del equipo y las fechas.",
                "Recibe una propuesta adaptada a tu caso.",
            ]),
        ],
        "faq": [
            ("¿Cómo ingreso al portal?", "Escríbenos por WhatsApp y te indicamos el acceso vigente."),
            ("¿Gestionan estadías corporativas?", "Sí, con facturación y convenios según el caso."),
            ("¿Dónde reporto un tema de mi unidad?", "Directamente con el equipo por WhatsApp."),
        ],
    },
]

NAV = [(p["slug"], p["nav"]) for p in PAGINAS]


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def schema(p):
    url = f"{DOMAIN}/{p['slug']}/"
    grafo = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": ["ApartmentComplex", "LocalBusiness"],
                "@id": f"{DOMAIN}/#lodging",
                "name": "Tokyo Plus Bogotá",
                "url": DOMAIN + "/",
                "telephone": "+57-302-223-1908",
                "address": {"@type": "PostalAddress", "addressLocality": "Bogotá", "addressRegion": "Bogotá D.C.", "addressCountry": "CO"},
                "image": DOMAIN + p["image"],
            },
            {
                "@type": "WebPage",
                "@id": url + "#webpage",
                "url": url,
                "name": p["title"],
                "description": p["desc"],
                "isPartOf": {"@id": DOMAIN + "/#website"},
                "about": {"@id": DOMAIN + "/#lodging"},
                "inLanguage": "es",
            },
            {
                "@type": "FAQPage",
                "@id": url + "#faq",
                "mainEntity": [
                    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}}
                    for q, a in p["faq"]
                ],
            },
        ],
    }
    return json.dumps(grafo, ensure_ascii=False, indent=2)


def html(p):
    url = f"{DOMAIN}/{p['slug']}/"
    nav = "".join(f'<a href="/{s}/">{esc(n)}</a>' for s, n in NAV)
    bloques = ""
    for titulo, cuerpo, pasos in p["blocks"]:
        items = "".join(f"<li>{esc(x)}</li>" for x in pasos)
        bloques += (
            '<article className="proof-card">'
            f"<h3>{esc(titulo)}</h3><p>{esc(cuerpo)}</p>"
            f"<ol class=\"pasos\">{items}</ol></article>"
        ).replace("className", "class")
    faq = "".join(
        f'<li><details><summary>{esc(q)}</summary><p>{esc(a)}</p></details></li>' for q, a in p["faq"]
    )
    return f"""<!doctype html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="theme-color" content="#2F2E2E" />
<title>{esc(p['title'])}</title>
<meta name="description" content="{esc(p['desc'])}" />
<link rel="canonical" href="{url}" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Tokyo Plus Bogotá" />
<meta property="og:locale" content="es_CO" />
<meta property="og:title" content="{esc(p['title'])}" />
<meta property="og:description" content="{esc(p['desc'])}" />
<meta property="og:url" content="{url}" />
<meta property="og:image" content="{DOMAIN}/images/og-image-tokyo-plus.webp" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="{esc(p['alt'])}" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin />
<link rel="stylesheet" href="/css/site.css" />
<script type="application/ld+json">
{schema(p)}
</script>
</head>
<body>
<div class="site-shell">
<p class="announcement">ESTADÍAS FLEXIBLES · CHICÓ NORTE, BOGOTÁ</p>
<header class="site-header">
<a class="brand" href="/" aria-label="Tokyo Plus Bogotá - inicio"><strong class="brand-mark" aria-hidden="true">T+</strong><span class="brand-word"><strong>TOKYO PLUS</strong><small>BOGOTÁ</small></span></a>
<nav class="landing-nav" aria-label="Navegación de servicios">{nav}<a href="/#apartamentos">Volver al inicio</a></nav>
<a class="btn btn-primary btn-sm" href="#disponibilidad">Reservar</a>
</header>
<main>
<section class="hero" id="inicio" aria-labelledby="hero-title">
<figure class="hero-media"><img src="{p['image']}" alt="{esc(p['alt'])}" width="{p['w']}" height="{p['h']}" loading="eager" fetchpriority="high" decoding="async" /><figcaption class="hero-caption"><i aria-hidden="true"></i>Chicó Norte · Bogotá</figcaption></figure>
<div class="hero-overlay"><div class="hero-card">
<p class="eyebrow">{esc(p['eyebrow'])}</p>
<h1 id="hero-title" class="hero-title">{esc(p['h1'])}</h1>
<p class="hero-lead">{esc(p['lead'])}</p>
<div class="hero-actions"><a class="btn btn-primary" href="#disponibilidad">Ver disponibilidad</a><a class="btn btn-quiet" href="/#apartamentos">Volver al inicio ↗</a></div>
</div></div>
</section>
<section class="booking-wrap" id="disponibilidad"><div class="booking-panel"><p class="booking-heading">Consulta tu estadía</p><p class="booking-note">Escríbenos por WhatsApp con tus fechas y número de huéspedes. Te respondemos con la disponibilidad.</p><a class="btn btn-primary" href="{WA}?text={esc(p['h1'])}">Consultar disponibilidad</a></div></section>
<section class="section section-proof"><div class="section-heading"><p class="eyebrow">CÓMO FUNCIONA</p><h2>{esc(p['h1'])}</h2><p class="section-intro">{esc(p['lead'])}</p></div><div class="proof-grid">{bloques}</div></section>
<section class="section section-faq"><div class="section-heading"><p class="eyebrow">PREGUNTAS FRECUENTES</p><h2>Lo que más nos preguntan</h2></div><ul class="faq-list">{faq}</ul></section>
<section class="section section-final"><div class="final-inner"><p class="eyebrow">¿NECESITAS AYUDA?</p><h2>Estamos a un mensaje de distancia.</h2><p>Escríbenos por WhatsApp y te ayudamos con tu caso en Tokyo Plus Bogotá.</p><a class="btn btn-primary" href="{WA}">Ver disponibilidad</a></div></section>
</main>
<footer class="site-footer"><a class="brand footer-brand" href="/" aria-label="Tokyo Plus Bogotá - inicio"><strong class="brand-mark" aria-hidden="true">T+</strong><span class="brand-word"><strong>TOKYO PLUS</strong><small>BOGOTÁ</small></span></a><div class="footer-col"><p class="footer-line">Un lugar para estar. Una ciudad para descubrir.</p><p>Chicó Norte, Bogotá D.C., Colombia</p><p><a href="{DOMAIN}">tokyobogotarentals.com</a></p></div><div class="footer-col"><a href="{WA}">WhatsApp · +57 302 223 1908</a></div><p class="footer-rights">© 2026 Tokyo Plus Bogotá. Todos los derechos reservados.</p></footer>
<a class="floating-whatsapp" href="{WA}" aria-label="Contactar a Tokyo Plus por WhatsApp"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.4A10 10 0 1 0 12 2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></a>
</div>
</body>
</html>
"""


def main():
    for p in PAGINAS:
        if not (50 <= len(p["title"]) <= 60):
            print(f"AVISO title {p['slug']}: {len(p['title'])}")
        if not (150 <= len(p["desc"]) <= 160):
            print(f"AVISO desc {p['slug']}: {len(p['desc'])}")
        d = os.path.join(PUBLIC, p["slug"])
        os.makedirs(d, exist_ok=True)
        open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(html(p))
        print(f"OK /{p['slug']}/  title={len(p['title'])} desc={len(p['desc'])}")


if __name__ == "__main__":
    main()
