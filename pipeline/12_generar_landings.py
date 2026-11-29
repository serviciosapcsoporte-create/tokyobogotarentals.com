"""APC-008 · Genera 6 landings ES indexables por keyword + CSS compartido.

Cada salida es un HTML estático en public/<slug>/index.html, con:
title 50-60, description 150-160, canonical, OG, JSON-LD, H1 único, H2/H3,
faq, enlaces internos y WhatsApp. Copia styles.css a public/css/site.css.

Uso: python 12_generar_landings.py
"""
import json
import os
import shutil
import sys

sys.stdout.reconfigure(encoding="utf-8")

BASE = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008"
SITE = os.path.join(BASE, "tokyo-plus-site")
PUBLIC = os.path.join(SITE, "public")
DOMAIN = "https://tokyobogotarentals.com"
WHATSAPP = "https://wa.me/573022231908"

PAGINAS = [
    {
        "slug": "apartahotel-bogota",
        "nav": "Apartahotel",
        "title": "Apartahotel en Bogotá: estadías por días | Tokyo Plus",
        "desc": "Apartahotel en Bogotá con cocina equipada, coworking, gimnasio y terraza en Chicó Norte. Estadías por días o meses. Consulta disponibilidad por WhatsApp.",
        "h1": "Apartahotel en Bogotá con cocina propia y servicio de edificio",
        "eyebrow": "APARTA HOTEL BOUTIQUE · CHICÓ NORTE",
        "lead": "Vive la independencia de un apartamento amoblado con los servicios de un edificio boutique en Chicó Norte, Bogotá. Ideales para estadías por días o por meses.",
        "image": "/images/hero/hero-panoramico-tokyo-plus-chico-norte-21-1920x1080.webp",
        "w": 1920, "h": 1080,
        "alt": "Terraza panorámica del apartahotel Tokyo Plus en Chicó Norte, Bogotá",
        "benefits": [
            ("Cocina equipada", "Prepara tus comidas sin depender de un restaurante ni de horarios fijos."),
            ("Servicios de edificio", "Coworking, gimnasio 24/7, terraza y asistencia permanente."),
            ("Estadías flexibles", "Reserva por días, semanas o meses según tu proyecto en Bogotá."),
        ],
        "faq": [
            ("¿Qué diferencia a un apartahotel de un hotel?", "Tienes un apartamento con cocina y espacios propios, más los servicios del edificio y la atención del equipo."),
            ("¿Puedo quedarse por meses?", "Sí. Consultamos disponibilidad para estadías largas, trabajo remoto y proyectos en la ciudad."),
            ("¿Cómo reservo?", "Escríbenos por WhatsApp con tus fechas y número de huéspedes para confirmar disponibilidad."),
        ],
    },
    {
        "slug": "hotel-boutique-bogota",
        "nav": "Hotel boutique",
        "title": "Hotel boutique en Bogotá, diseño japonés | Tokyo Plus",
        "desc": "Hotel boutique en Bogotá inspirado en el diseño japonés, en Chicó Norte. Apartamentos amoblados, terraza y asistencia 24/7. Consulta disponibilidad. Reserva ya.",
        "h1": "Hotel boutique en Bogotá con alma japonesa, en Chicó Norte",
        "eyebrow": "DISEÑO JAPONÉS · BOGOTÁ",
        "lead": "Una alternativa boutique a la hotelería tradicional: apartamentos serenos, luz natural y una ubicación que te conecta con la ciudad sin alejarte de ti.",
        "image": "/images/hero/hero-apartamento-amoblado-diseno-japones.webp",
        "w": 1920, "h": 1280,
        "alt": "Apartamento amoblado de inspiración japonesa en Tokyo Plus, Bogotá",
        "benefits": [
            ("Estética Japandi", "Líneas limpias, materiales honestos y mucho aire entre los objetos."),
            ("Espacios propios", "Sala, cocina y dormitorio para vivir tu estadía a tu ritmo."),
            ("Atención cercana", "Asistencia por WhatsApp y presencia del equipo todos los días."),
        ],
        "faq": [
            ("¿Es un hotel convencional?", "No: es un apartahotel boutique, con unidades amobladas en lugar de habitaciones."),
            ("¿Dónde queda?", "En Chicó Norte, Bogotá, cerca de la Calle 104 y la Autopista Norte."),
            ("¿Cómo reservo?", "Escríbenos por WhatsApp con tus fechas para revisar disponibilidad."),
        ],
    },
    {
        "slug": "apartamentos-por-dias-bogota",
        "nav": "Por días",
        "title": "Apartamentos por días en Bogotá | Tokyo Plus Chicó Norte",
        "desc": "Apartamentos por días en Bogotá, en Chicó Norte. Cocina equipada, coworking, gimnasio y terraza para estadías cortas. Consulta disponibilidad por WhatsApp.",
        "h1": "Apartamentos por días en Bogotá, listos para tu llegada",
        "eyebrow": "ESTADÍAS CORTAS · BOGOTÁ",
        "lead": "Escapadas, viajes de trabajo o visitas a la ciudad: alquila por días con la comodidad de un apartamento amoblado y la practicidad de un edificio con servicios.",
        "image": "/images/apartamentos/apartamento-estudio-cocina-y-comedor.webp",
        "w": 1200, "h": 800,
        "alt": "Estudio amoblado con cocina y comedor para estadías por días en Bogotá",
        "benefits": [
            ("Llegada sencilla", "Coordinamos tu ingreso y te dejamos indicaciones claras de acceso."),
            ("Todo incluido", "Cocina, Wi-Fi, amenities y asistencia durante tu estadía corta."),
            ("Ubicación práctica", "Chicó Norte, cerca de la Calle 104 y la Autopista Norte."),
        ],
        "faq": [
            ("¿Cuál es el mínimo de días?", "Cuéntanos tus fechas y te confirmamos las opciones disponibles para tu caso."),
            ("¿Incluye servicios?", "Sí, las unidades tienen cocina equipada y acceso a las amenidades del edificio."),
            ("¿Cómo reservo?", "Escríbenos por WhatsApp con llegada, salida y número de huéspedes."),
        ],
    },
    {
        "slug": "apartamentos-turisticos-bogota",
        "nav": "Turísticos",
        "title": "Apartamentos turísticos en Bogotá | Tokyo Plus Chicó Norte",
        "desc": "Apartamentos turísticos en Bogotá con cocina, terraza y coworking en Chicó Norte. Conoce Tokyo Plus y consulta disponibilidad por WhatsApp. Reserva directa.",
        "h1": "Apartamentos turísticos en Bogotá para descubrir la ciudad a tu ritmo",
        "eyebrow": "ALOJAMIENTO TURÍSTICO · CHICÓ NORTE",
        "lead": "Una base cómoda para recorrer Bogotá: apartamentos amoblados en un edificio con servicios, con la libertad de cocinar y la calma de un espacio propio.",
        "image": "/images/entorno/vista-bogota-norte-desde-terraza-tokyo-plus.webp",
        "w": 1400, "h": 933,
        "alt": "Vista de Bogotá desde la terraza de Tokyo Plus, alojamiento turístico en Chicó Norte",
        "benefits": [
            ("Zona conectada", "Cerca de la Calle 100, restaurantes y parques de Chicó Norte."),
            ("Experiencia local", "Guías del barrio y recomendaciones del equipo para moverte."),
            ("Comodidad de casa", "Cocina, lavadora y espacios para descansar después de recorrer la ciudad."),
        ],
        "faq": [
            ("¿Sirve para turismo?", "Sí, es alojamiento turístico con unidades amobladas y servicios de edificio."),
            ("¿Qué hay cerca?", "Restaurantes, cafés, parques y la zona financiera de la Calle 100."),
            ("¿Cómo reservo?", "Escríbenos por WhatsApp con tus fechas y número de huéspedes."),
        ],
    },
    {
        "slug": "apartamentos-amoblados-bogota-por-meses",
        "nav": "Por meses",
        "title": "Apartamentos amoblados en Bogotá por meses | Tokyo Plus",
        "desc": "Apartamentos amoblados en Bogotá por meses, en Chicó Norte. Cocina, coworking y gimnasio para estadías largas. Consulta disponibilidad por WhatsApp. Reserva.",
        "h1": "Apartamentos amoblados en Bogotá por meses, sin compromisos innecesarios",
        "eyebrow": "ESTADÍAS LARGAS · BOGOTÁ",
        "lead": "Para proyectos, trabajo remoto o temporadas en la ciudad: un apartamento amoblado con servicios de edificio que se adapta a tu ritmo durante semanas o meses.",
        "image": "/images/apartamentos/apartamento-dormitorio-ventanales-amplios.webp",
        "w": 1200, "h": 800,
        "alt": "Dormitorio amoblado con ventanales para estadías por meses en Bogotá",
        "benefits": [
            ("Pensado para quedarse", "Cocina, lavadora y espacios de trabajo dentro de la unidad."),
            ("Rutina completa", "Gimnasio, coworking y asistencia disponibles todos los días."),
            ("Ubicación estable", "Chicó Norte, con acceso a la Calle 104 y la Autopista Norte."),
        ],
        "faq": [
            ("¿Aceptan estancias mensuales?", "Sí, consultamos disponibilidad y condiciones para estadías largas."),
            ("¿Las unidades están amobladas?", "Sí, incluyen cocina equipada y mobiliario para vivir durante tu temporada."),
            ("¿Cómo consulto?", "Escríbenos por WhatsApp con las fechas aproximadas de llegada y salida."),
        ],
    },
    {
        "slug": "apartamentos-chico-norte",
        "nav": "Chicó Norte",
        "title": "Apartamentos amoblados en Chicó Norte | Tokyo Plus",
        "desc": "Apartamentos amoblados en Chicó Norte, Bogotá. Terraza, coworking y gimnasio en un edificio boutique. Consulta disponibilidad por WhatsApp. Reserva directa.",
        "h1": "Apartamentos amoblados en Chicó Norte, Bogotá",
        "eyebrow": "GUÍA DEL BARRIO · CHICÓ NORTE",
        "lead": "Vive el norte de Bogotá como un local: restaurantes, cafés, parques y la zona financiera de la Calle 100 a mano, con un apartamento propio como base.",
        "image": "/images/amenities/terraza/terraza-panoramica-vista-ciudad-bogota.webp",
        "w": 1200, "h": 800,
        "alt": "Terraza panorámica con vista a Chicó Norte, Bogotá, desde Tokyo Plus",
        "benefits": [
            ("Calle 104 y Autopista Norte", "Referencias claras para moverte por el norte de la ciudad."),
            ("Gastronomía y parques", "Opciones para comer y caminar cerca del edificio."),
            ("Vista de la ciudad", "Terraza panorámica para descomprimir al final del día."),
        ],
        "faq": [
            ("¿Chicó Norte es buen lugar para alojarse?", "Sí: combina zonas financieras, restaurantes y parques con buena conexión vial."),
            ("¿Qué tan lejos está del aeropuerto?", "El aeropuerto El Dorado queda al occidente; calcula entre 30 y 45 minutos según el tráfico."),
            ("¿Cómo reservo?", "Escríbenos por WhatsApp con tus fechas para ver opciones disponibles."),
        ],
    },
]

NAVLINKS = [("p", slug, kw) for slug, kw in []]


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
    nav = "".join(f'<a href="/{q["slug"]}/">{esc(q["nav"])}</a>' for q in PAGINAS if q["slug"] != p["slug"])
    og_alt = esc(p["alt"])
    beneficios = "".join(
        f'<article class="proof-card"><h3>{esc(t)}</h3><p>{esc(b)}</p></article>' for t, b in p["benefits"]
    )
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
<meta property="og:image:alt" content="{og_alt}" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='10' fill='%232F2E2E'/%3E%3Ctext x='32' y='44' font-family='Arial' font-size='32' font-weight='700' fill='%23FFFFFF' text-anchor='middle'%3ET+%3C/text%3E%3C/svg%3E" />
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
<nav class="landing-nav" aria-label="Guías y landings">{nav}<a href="/#apartamentos">Apartamentos</a></nav>
<a class="btn btn-primary btn-sm" href="#disponibilidad">Reservar</a>
</header>
<main>
<section class="hero" id="inicio" aria-labelledby="hero-title">
<figure class="hero-media"><img src="{p['image']}" alt="{esc(p['alt'])}" width="{p['w']}" height="{p['h']}" loading="eager" fetchpriority="high" decoding="async" /><figcaption class="hero-caption"><i aria-hidden="true"></i>Chicó Norte · Bogotá</figcaption></figure>
<div class="hero-overlay"><div class="hero-card">
<p class="eyebrow">{esc(p['eyebrow'])}</p>
<h1 id="hero-title" class="hero-title">{esc(p['h1'])}</h1>
<p class="hero-lead">{esc(p['lead'])}</p>
<div class="hero-actions"><a class="btn btn-primary" href="#disponibilidad">Ver disponibilidad</a><a class="btn btn-quiet" href="/#apartamentos">Explorar apartamentos ↗</a></div>
</div></div>
</section>
<section class="booking-wrap" id="disponibilidad"><div class="booking-panel"><p class="booking-heading">Consulta tu estadía</p><p class="booking-note">Escríbenos por WhatsApp con tus fechas y número de huéspedes. Te respondemos con la disponibilidad.</p><a class="btn btn-primary" href="{WHATSAPP}?text={esc(p['h1'])}">Consultar disponibilidad</a></div></section>
<section class="section section-proof"><div class="section-heading"><p class="eyebrow">POR QUÉ TOKYO PLUS</p><h2>{esc(p['h1'])}</h2><p class="section-intro">{esc(p['lead'])}</p></div><div class="proof-grid">{beneficios}</div></section>
<section class="section section-faq"><div class="section-heading"><p class="eyebrow">PREGUNTAS FRECUENTES</p><h2>Lo que más nos preguntan</h2></div><ul class="faq-list">{faq}</ul></section>
<section class="section section-final"><div class="final-inner"><p class="eyebrow">TU PRÓXIMA ESTADÍA EMPIEZA AQUÍ</p><h2>Encuentra tu espacio en Bogotá.</h2><p>Cuéntanos tus fechas y te ayudamos a consultar las opciones disponibles en Tokyo Plus.</p><a class="btn btn-primary" href="{WHATSAPP}?text=Hola%2C%20quiero%20consultar%20disponibilidad%20en%20Tokyo%20Plus%20Bogot%C3%A1.">Ver disponibilidad</a></div></section>
</main>
<footer class="site-footer"><a class="brand footer-brand" href="/" aria-label="Tokyo Plus Bogotá - inicio"><strong class="brand-mark" aria-hidden="true">T+</strong><span class="brand-word"><strong>TOKYO PLUS</strong><small>BOGOTÁ</small></span></a><div class="footer-col"><p class="footer-line">Un lugar para estar. Una ciudad para descubrir.</p><p>Chicó Norte, Bogotá D.C., Colombia</p><p><a href="{DOMAIN}">tokyobogotarentals.com</a></p></div><div class="footer-col"><a href="{WHATSAPP}">WhatsApp · +57 302 223 1908</a></div><p class="footer-rights">© 2026 Tokyo Plus Bogotá. Todos los derechos reservados.</p></footer>
<a class="floating-whatsapp" href="{WHATSAPP}" aria-label="Contactar a Tokyo Plus por WhatsApp"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.4A10 10 0 1 0 12 2Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg></a>
</div>
</body>
</html>
"""


def main():
    css_dest = os.path.join(PUBLIC, "css")
    os.makedirs(css_dest, exist_ok=True)
    shutil.copy2(os.path.join(SITE, "src", "styles.css"), os.path.join(css_dest, "site.css"))
    for p in PAGINAS:
        if not (50 <= len(p["title"]) <= 60):
            print(f"AVISO title {p['slug']}: {len(p['title'])} chars")
        if not (150 <= len(p["desc"]) <= 160):
            print(f"AVISO desc {p['slug']}: {len(p['desc'])} chars")
        d = os.path.join(PUBLIC, p["slug"])
        os.makedirs(d, exist_ok=True)
        open(os.path.join(d, "index.html"), "w", encoding="utf-8").write(html(p))
        print(f"OK /{p['slug']}/  title={len(p['title'])} desc={len(p['desc'])}")
    print("CSS -> public/css/site.css")


if __name__ == "__main__":
    main()
