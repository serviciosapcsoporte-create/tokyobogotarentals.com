import { useEffect, useState } from "react";
import {
  ADDRESS,
  CONTACTS,
  HOSPITRI_WHATSAPP,
  MAPS_DIRECTIONS_URL,
  MAPS_EMBED_URL,
  MAPS_URL,
  REVIEWS,
  SITE,
  contactFor,
  copy,
  waLink,
  type Locale,
} from "./content";

const HERO_ALT_ES =
  "Fachada del edificio Tokyo Plus al atardecer, con la terraza iluminada y el aviso Tokyo+, en Chicó Norte, Bogotá";
const HERO_ALT_EN =
  "Tokyo Plus building facade at dusk, with the lit rooftop terrace and Tokyo+ sign in Chicó Norte, Bogotá";

/** Isotipo oficial de WhatsApp (Simple Icons, licencia CC0). */
const WA_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d={WA_PATH} />
  </svg>
);


/** Galería del entorno (fotos #17, #22 y #36 del PDF): solo lo que rodea al Apto #507.
 *  Sin interiores del 507 (cocina/comedor) para no repetir lo que ya muestran los bloques. */
const SURROUNDING = [
  {
    src: "images/507/strip-02-coworking-sala-reuniones.webp",
    altEs: "Sala de coworking de Tokyo Plus con mesa de trabajo, sillas ergonómicas y TV",
    altEn: "Tokyo Plus coworking room with a work table, ergonomic chairs and TV",
    eyebrowEs: "COWORKING / OFICINAS",
    eyebrowEn: "COWORKING / OFFICES",
    titleEs: "Sala de coworking y oficinas",
    titleEn: "Coworking and office room",
    bodyEs: "Espacio de trabajo compartido en el edificio, ideal para trabajo remoto, reuniones y estadías de negocios.",
    bodyEn: "Shared work space in the building, ideal for remote work, meetings and business stays.",
  },
  {
    src: "images/507/tokyo-plus-recepcion-lobby.webp",
    altEs: "Recepción y lobby de Tokyo Plus en Chicó Norte, Bogotá",
    altEn: "Reception and lobby at Tokyo Plus in Chicó Norte, Bogotá",
    eyebrowEs: "RECEPCIÓN",
    eyebrowEn: "RECEPTION",
    titleEs: "Recepción y lobby",
    titleEn: "Reception and lobby",
    bodyEs: "Lobby de ingreso con recepción y espacios comunes del edificio Tokyo Plus.",
    bodyEn: "Entrance lobby with reception and common areas at Tokyo Plus building.",
  },
  {
    src: "images/507/tokyo-plus-gimnasio-equipado.webp",
    altEs: "Gimnasio equipado de Tokyo Plus con vista a la ciudad",
    altEn: "Equipped gym at Tokyo Plus with city view",
    eyebrowEs: "GIMNASIO",
    eyebrowEn: "GYM",
    titleEs: "Gimnasio equipado",
    titleEn: "Equipped gym",
    bodyEs: "Gimnasio del edificio disponible para huéspedes, práctico para rutinas durante tu estadía.",
    bodyEn: "Building gym available for guests, practical for workouts during your stay.",
  },
  {
    src: "images/507/strip-05-terraza-tokyo-plus.webp",
    altEs: "Terraza de Tokyo Plus con deck de madera, toboganes y vista a Chicó Norte",
    altEn: "Tokyo Plus terrace with wooden deck, slides and views over Chicó Norte",
    eyebrowEs: "TERRAZA",
    eyebrowEn: "TERRACE",
    titleEs: "Terraza con vista",
    titleEn: "Terrace with a view",
    bodyEs: "Terraza común del edificio con deck de madera y vista abierta sobre Chicó Norte.",
    bodyEn: "Shared building terrace with a wooden deck and open views over Chicó Norte.",
  },
  {
    src: "images/507/strip-03-edificio-tokyo-plus-vista-aerea.webp",
    altEs: "Vista aérea del edificio Tokyo Plus y el parqueadero en Chicó Norte, Bogotá",
    altEn: "Aerial view of the Tokyo Plus building and its parking area in Chicó Norte, Bogotá",
    eyebrowEs: "EL EDIFICIO",
    eyebrowEn: "THE BUILDING",
    titleEs: "Tokyo Plus en Chicó Norte",
    titleEn: "Tokyo Plus in Chicó Norte",
    bodyEs: "Vista aérea del edificio y su entorno en Chicó Norte, Bogotá, cerca de la Calle 100 y la Autopista Norte.",
    bodyEn: "Aerial view of the building and its surroundings in Chicó Norte, Bogotá, near Calle 100 and Autopista Norte.",
  },
] as const;

function setMeta(selector: string, content: string, attr: "name" | "property" = "name") {
  const el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${selector}"]`);
  if (el) el.content = content;
}



type Showcase = { id: string; eyebrow: string; title: string; body: string; items: readonly string[]; src: string; alt: string };

function ShowcaseBlock({ block, onOpen, reverse }: { block: Showcase; onOpen: () => void; reverse: boolean }) {
  return (
    <section className={`section showcase${reverse ? " is-reverse" : ""}`} id={`bloque-${block.id}`} aria-labelledby={`showcase-${block.id}-title`}>
      <div className="showcase-inner">
        <button type="button" className="showcase-media" onClick={onOpen} aria-label={`Ampliar imagen: ${block.title}`}>
          <img src={block.src} alt={block.alt} loading="lazy" decoding="async" width={1600} height={1067} />
          <span className="showcase-zoom" aria-hidden="true">+</span>
        </button>
        <div className="showcase-copy">
          <p className="eyebrow">{block.eyebrow}</p>
          <h2 id={`showcase-${block.id}-title`}>{block.title}</h2>
          <p className="section-intro">{block.body}</p>
          <ul className="showcase-list">
            {block.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Lightbox({ blocks, index, onClose, onPrev, onNext, ctaLabel, ctaHref }: { blocks: readonly Showcase[]; index: number; onClose: () => void; onPrev: () => void; onNext: () => void; ctaLabel: string; ctaHref: string }) {
  const block = blocks[index];
  if (!block) return null;
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={block.title} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="lightbox-panel">
        <div className="lightbox-top">
          <p className="lightbox-counter">{index + 1} / {blocks.length}</p>
          <button type="button" className="lightbox-close" onClick={onClose} aria-label="Cerrar / Close">×</button>
        </div>
        <figure className="lightbox-figure">
          <img src={block.src} alt={block.alt} />
        </figure>
        <div className="lightbox-copy">
          <p className="eyebrow">{block.eyebrow}</p>
          <h3 className="lightbox-title">{block.title}</h3>
          <p className="lightbox-text">{block.body}</p>
          <div className="lightbox-actions">
            <a className="btn btn-primary btn-sm" href={ctaHref} target="_blank" rel="noopener noreferrer">{ctaLabel}</a>
          </div>
        </div>
        <div className="lightbox-nav">
          <button type="button" className="lightbox-nav-btn" onClick={onPrev} aria-label="Anterior / Previous">‹</button>
          <button type="button" className="lightbox-nav-btn" onClick={onNext} aria-label="Siguiente / Next">›</button>
        </div>
      </div>
    </div>
  );
}
export default function App() {
  const [locale, setLocale] = useState<Locale>("es");
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ kind: "showcase" | "photos"; index: number } | null>(null);
  const c = copy[locale];
  const isEs = locale === "es";
  const contact = contactFor(locale);
  const tx = (es: string, en: string) => (isEs ? es : en);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = isEs
      ? "Tokyo Plus Apto #507 | Condominio amoblado en Chicó Norte, Bogotá"
      : "Tokyo Plus Apto #507 | Furnished Condo in Chicó Norte, Bogotá";
    const description = isEs
      ? "Condominio amoblado en Tokyo Plus, Apto #507, Chicó Norte (Chapinero), Bogotá. Cerca de la Calle 100 y la Autopista Norte. Reserva directa con Hospitri o WhatsApp."
      : "Furnished condo at Tokyo Plus, Apto #507, Chicó Norte (Chapinero), Bogotá. Near Calle 100 and Autopista Norte. Book direct with Hospitri or WhatsApp.";
    setMeta("description", description);
    setMeta("og:title", document.title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:locale", isEs ? "es_CO" : "en_US", "property");
    setMeta("twitter:title", document.title);
    setMeta("twitter:description", description);
  }, [locale, isEs]);

  const showcase = c.showcaseBlocks;
  const photos = SURROUNDING.map((s) => ({
    id: s.src,
    eyebrow: tx(s.eyebrowEs, s.eyebrowEn),
    title: tx(s.titleEs, s.titleEn),
    body: tx(s.bodyEs, s.bodyEn),
    items: [] as readonly string[],
    src: s.src,
    alt: tx(s.altEs, s.altEn),
  }));
  useEffect(() => {
    // Deep-link: al abrir .../#fotos la carga de imágenes mueve el layout y el ancla queda corrida.
    const hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    const target = () => document.querySelector(hash);
    const align = () => {
      const el = target();
      if (el) el.scrollIntoView({ block: "start", behavior: "auto" });
    };
    const timers = [80, 400, 1200, 2400].map((ms) => window.setTimeout(align, ms));
    const onLoad = () => window.setTimeout(align, 120);
    window.addEventListener("load", onLoad, { once: true });
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("load", onLoad);
    };
  }, []);

  useEffect(() => {
    if (lightbox === null) return;
    const listLen = lightbox.kind === "showcase" ? showcase.length : photos.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((cur) => (cur ? { ...cur, index: (cur.index + 1) % listLen } : cur));
      if (e.key === "ArrowLeft") setLightbox((cur) => (cur ? { ...cur, index: (cur.index - 1 + listLen) % listLen } : cur));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [lightbox, showcase.length, photos.length]);

  return (
    <div className="site-shell">
      <p className="domain-ribbon">
        <span className="domain-ribbon-name">WWW.TOKYOBOGOTARENTALS.COM</span>
      </p>

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Tokyo Plus Bogotá — inicio">
          <strong className="brand-mark" aria-hidden="true">T+</strong>
          <span className="brand-word">
            <strong>TOKYO PLUS</strong>
            <small>BOGOTÁ</small>
          </span>
        </a>

        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label={isEs ? "Navegación principal" : "Main navigation"}>
          <a href="#bloque-estudio" onClick={() => setMenuOpen(false)}>{isEs ? "El condominio" : "The condo"}</a>
          <a href="#fotos" onClick={() => setMenuOpen(false)}>{isEs ? "Fotos" : "Photos"}</a>
          <a href="#resenas" onClick={() => setMenuOpen(false)}>{isEs ? "Reseñas" : "Reviews"}</a>
          <a href="#ubicacion" onClick={() => setMenuOpen(false)}>{isEs ? "Ubicación" : "Location"}</a>
          <a href="#contactos" onClick={() => setMenuOpen(false)}>{isEs ? "Contacto" : "Contact"}</a>
        </nav>

        <div className="header-actions">
          <label className="lang-switch" title={c.langLabel}>
            <span className="visually-hidden">{c.langLabel}</span>
            <button
              type="button"
              className={locale === "es" ? "is-active" : ""}
              aria-pressed={locale === "es"}
              onClick={() => setLocale("es")}
            >ES</button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              className={locale === "en" ? "is-active" : ""}
              aria-pressed={locale === "en"}
              onClick={() => setLocale("en")}
            >EN</button>
          </label>
          <a
            className="btn btn-primary btn-sm"
            href={`https://wa.me/${HOSPITRI_WHATSAPP.phone}?text=${encodeURIComponent(c.bookingDirectMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {c.reserve}
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={isEs ? "Abrir menú" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span aria-hidden="true">{menuOpen ? "×" : "≡"}</span>
          </button>
        </div>
      </header>

      <main id="contenido">
        {/* 1. HERO EDITORIAL + RESERVA RÁPIDA */}
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <figure className="hero-media">
            <img
              src="images/507/hero-tokyo-plus-edificio-atardecer-1000x1000.webp"
              srcSet="images/507/hero-tokyo-plus-edificio-atardecer-1000x1000.webp 1000w, images/507/hero-tokyo-plus-edificio-atardecer-1600x1600.webp 1600w"
              sizes="(min-width: 1024px) 700px, 100vw"
              alt={tx(HERO_ALT_ES, HERO_ALT_EN)}
              width={1000}
              height={1000}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption className="hero-caption"><i aria-hidden="true" />{c.heroCaption}</figcaption>
          </figure>

          <div className="hero-overlay">
            <div className="hero-card">
              <p className="eyebrow">{c.heroEyebrow}</p>
              <h1 id="hero-title" className="hero-title">{c.heroTitle}</h1>
              <div className="hero-actions">
                <a
                  className="btn btn-primary"
                  href={SITE.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {c.heroPrimary}
                </a>
              </div>
              <p className="hero-note">{c.heroNote}</p>

              {/* Bloque inferior: dominio oficial, QR de Hospitri y chat de WhatsApp por idioma */}
              <div className="hero-top">
                <a
                  className="hero-domain"
                  href={SITE.domain}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="hero-domain-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
                    <path d="M3.5 12h17M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  <span className="hero-domain-url">WWW.TOKYOBOGOTARENTALS.COM</span>
                </a>

                <div className="hero-qrs">
                  <a className="hero-qr" href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer">
                    <img
                      className="qr-image"
                      src="images/qr-hospitri.png"
                      alt={tx(
                        "Código QR para reservar el Apto #507 en Hospitri",
                        "QR code to book Apt #507 on Hospitri"
                      )}
                      width={128}
                      height={128}
                      loading="eager"
                      decoding="async"
                    />
                    <span className="qr-label">{tx("Reservar aquí", "Book here")}</span>
                  </a>

                  <a
                    className="wa-chip"
                    href={`https://wa.me/${HOSPITRI_WHATSAPP.phone}?text=${encodeURIComponent(c.bookingDirectMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon className="wa-chip-icon" />
                    <span className="wa-chip-copy">
                      <strong>{tx("Chat por WhatsApp", "WhatsApp chat")}</strong>
                      <span>{HOSPITRI_WHATSAPP.display}</span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="hero-intro" aria-label={isEs ? "Descripción del condominio" : "Condo overview"}>
          <div className="hero-intro-inner">
            <h2 className="hero-lead">{c.heroLead}</h2>
          </div>
        </section>

        {showcase[0] && <ShowcaseBlock block={showcase[0]} onOpen={() => setLightbox({ kind: "showcase", index: 0 })} reverse={false} />}


        {showcase[1] && <ShowcaseBlock block={showcase[1]} onOpen={() => setLightbox({ kind: "showcase", index: 1 })} reverse={true} />}


        {showcase[2] && <ShowcaseBlock block={showcase[2]} onOpen={() => setLightbox({ kind: "showcase", index: 2 })} reverse={false} />}

        {showcase[3] && <ShowcaseBlock block={showcase[3]} onOpen={() => setLightbox({ kind: "showcase", index: 3 })} reverse={true} />}

        {showcase[4] && <ShowcaseBlock block={showcase[4]} onOpen={() => setLightbox({ kind: "showcase", index: 4 })} reverse={false} />}

        {showcase[5] && <ShowcaseBlock block={showcase[5]} onOpen={() => setLightbox({ kind: "showcase", index: 5 })} reverse={true} />}

        {/* GALERÍA DEL ENTORNO: fotos del edificio y zonas comunes (no interiores del 507) */}
        <section className="section section-photos" id="fotos" aria-labelledby="photos-title">
          <div className="section-heading">
            <p className="eyebrow">{c.stripEyebrow}</p>
            <h2 id="photos-title">{c.stripTitle}</h2>
            <p className="section-intro">{c.stripBody}</p>
          </div>
          <div className="photo-grid" aria-label={isEs ? "Galería de fotos de Tokyo Plus" : "Tokyo Plus photo gallery"}>
            {photos.map((item, i) => (
              <button
                key={item.src}
                type="button"
                className="photo-card"
                onClick={() => setLightbox({ kind: "photos", index: i })}
                aria-label={`${isEs ? "Ampliar imagen" : "Open image"}: ${item.title}`}
              >
                <figure className="photo-media">
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="photo-zoom" aria-hidden="true">+</span>
                </figure>
                <span className="photo-caption">
                  <span className="photo-caption-title">{item.title}</span>
                  <span className="photo-caption-cta">{isEs ? "Ver foto" : "View photo"}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 5. PRUEBA SOCIAL VERIFICABLE (sin testimonios inventados) */}
        <section className="section section-trust" aria-labelledby="trust-title">
          <div className="trust-inner">
            <p className="eyebrow">{c.trustEyebrow}</p>
            <h2 id="trust-title">{c.trustTitle}</h2>
            <p className="section-intro">{c.trustBody}</p>
            <a className="btn btn-outline" href={`https://wa.me/${HOSPITRI_WHATSAPP.phone}?text=${encodeURIComponent(c.bookingDirectMessage)}`} target="_blank" rel="noopener noreferrer">
              {c.trustDirect} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        {/* RESEÑAS REALES: fijas, legibles en móvil y PC */}
        <section className="section section-reviews" id="resenas" aria-labelledby="reviews-title">
          <div className="section-heading">
            <p className="eyebrow">{c.reviewsEyebrow}</p>
            <h2 id="reviews-title">{c.reviewsTitle}</h2>
            <p className="section-intro">{c.reviewsBody}</p>
          </div>
          <ul className="reviews-grid">
            {REVIEWS.map((review) => {
              const stars = "★".repeat(review.stars);
              const stay = isEs ? review.stayEs : review.stayEn;
              const replyLabel = isEs ? review.replyLabelEs : review.replyLabelEn;
              const meta = [review.location, stay].filter(Boolean).join(" · ");
              return (
                <li className="review-card" key={review.name}>
                  <p className="review-stars" aria-label={isEs ? `${review.stars} de 5 estrellas` : `${review.stars} out of 5 stars`}>
                    <span aria-hidden="true">{stars}</span>
                  </p>
                  <blockquote className="review-text">"{review.text}"</blockquote>
                  <p className="review-author">
                    <strong>{review.name}</strong>
                    {meta ? <span>{meta}</span> : null}
                  </p>
                  {review.reply ? (
                    <details className="review-reply">
                      <summary className="review-reply-label">{replyLabel}</summary>
                      <p className="review-reply-text">"{review.reply}"</p>
                    </details>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>

        {/* UBICACIÓN: dirección exacta y mapa directo a Google Maps (GEO) */}
        <section className="section section-location" id="ubicacion" aria-labelledby="location-title">
          <div className="section-heading">
            <p className="eyebrow">{tx("UBICACIÓN", "LOCATION")}</p>
            <h2 id="location-title">{tx("Dónde queda el Apto #507", "Where is Apt #507?")}</h2>
            <p className="section-intro">
              {tx(
                "Chicó Norte es un sector del norte de Bogotá, en la localidad de Chapinero, a unos 45 minutos del aeropuerto El Dorado. El Apto #507 queda a pocos minutos de la Calle 100 y la Autopista Norte.",
                "Chicó Norte is a district in the north of Bogotá, in the Chapinero locality, about 45 minutes from El Dorado airport. Apt #507 is minutes from Calle 100 and Autopista Norte."
              )}
            </p>
          </div>
          <div className="location-layout">
            <div className="location-copy">
              <address className="location-address">
                <strong>{ADDRESS.unit}</strong>
                <span>{ADDRESS.street}</span>
                <span>{ADDRESS.city}</span>
              </address>
              <div className="location-actions">
                <a className="text-link" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                  {tx("Ver en Google Maps", "View on Google Maps")}
                </a>
                <a className="text-link" href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                  {tx("Cómo llegar", "Get directions")}
                </a>
              </div>
            </div>
            <div className="location-map">
              <iframe
                title={tx("Mapa de Tokyo Plus Apto #507 en Chicó Norte, Bogotá", "Map of Tokyo Plus Apt #507 in Chicó Norte, Bogotá")}
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <section className="section section-conditions" id="condiciones" aria-labelledby="conditions-title">
          <div className="section-heading">
            <p className="eyebrow">{c.conditionsEyebrow}</p>
            <h2 id="conditions-title">{c.conditionsTitle}</h2>
            <p className="section-intro">{c.conditionsBody}</p>
          </div>
          <ul className="tick-list">
            {c.conditionsItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        {/* PREGUNTAS FRECUENTES (respuestas AEO de la ficha) */}
        <section className="section section-faq" id="preguntas" aria-labelledby="preguntas-title">
          <div className="section-heading">
            <p className="eyebrow">{tx("PREGUNTAS FRECUENTES", "FREQUENTLY ASKED QUESTIONS")}</p>
            <h2 id="preguntas-title">{c.faqTitle}</h2>
            <p className="section-intro">{c.faqBody}</p>
          </div>
          <ul className="faq-list">
            {c.faq.map(([q, a]) => (
              <li key={q}>
                <details>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              </li>
            ))}
          </ul>
          <div className="faq-contact">
            <p className="faq-contact-text">
              {tx("¿Listo para reservar? Escríbenos por WhatsApp:", "Ready to book? Message us on WhatsApp:")}
            </p>
            <div className="faq-contact-actions">
              <a
                className="wa-chip"
                href={`https://wa.me/${HOSPITRI_WHATSAPP.phone}?text=${encodeURIComponent(c.bookingDirectMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="wa-chip-icon" />
                <span className="wa-chip-copy">
                  <strong>WhatsApp</strong>
                  <span>{HOSPITRI_WHATSAPP.display}</span>
                </span>
              </a>
              {contact.email ? (
                <a className="contact-link" href={`mailto:${contact.email}`}>{contact.email}</a>
              ) : null}
            </div>
          </div>
        </section>

        {/* CONTACTOS: datos autorizados por el cliente (SOP pasos 1 y 7) */}
        <section className="section section-contacts" id="contactos" aria-labelledby="contactos-title">
          <div className="section-heading">
            <p className="eyebrow">{c.contactsEyebrow}</p>
            <h2 id="contactos-title">{c.contactsTitle}</h2>
            <p className="section-intro">{c.contactsBody}</p>
          </div>
          <ul className="contact-grid">
            <li className="contact-card">
              <span className="contact-tag">{tx("Español", "Spanish")}</span>
              <a
                className="wa-chip"
                href={`https://wa.me/${HOSPITRI_WHATSAPP.phone}?text=${encodeURIComponent(copy.es.bookingDirectMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="wa-chip-icon" />
                <span className="wa-chip-copy">
                  <strong>WhatsApp</strong>
                  <span>{HOSPITRI_WHATSAPP.display}</span>
                </span>
              </a>
              <p className="contact-note">{tx("Reservas y consultas en español.", "Bookings and questions in Spanish.")}</p>
            </li>
            <li className="contact-card">
              <span className="contact-tag">English</span>
              <a
                className="wa-chip"
                href={`https://wa.me/${HOSPITRI_WHATSAPP.phone}?text=${encodeURIComponent(copy.en.bookingDirectMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="wa-chip-icon" />
                <span className="wa-chip-copy">
                  <strong>WhatsApp</strong>
                  <span>{HOSPITRI_WHATSAPP.display}</span>
                </span>
              </a>
              <a className="contact-link" href={`mailto:${CONTACTS.en.email}`}>{CONTACTS.en.email}</a>
              <p className="contact-note">{tx("Reservas y consultas en inglés.", "Bookings and questions in English.")}</p>
            </li>
            <li className="contact-card">
              <span className="contact-tag">{tx("Reserva directa", "Direct booking")}</span>
              <h3 className="contact-name">Tokyo Plus</h3>
              <a className="contact-link" href={SITE.domain} target="_blank" rel="noopener noreferrer">
                WWW.TOKYOBOGOTARENTALS.COM
              </a>
              <a className="contact-link" href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer">
                Hospitri · Apto #507 <span aria-hidden="true">↗</span>
              </a>
              <p className="contact-note">{ADDRESS.unit} · {ADDRESS.street} · {ADDRESS.city}</p>
            </li>
          </ul>
        </section>

      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#inicio" aria-label="Tokyo Plus Bogotá — inicio">
          <strong className="brand-mark" aria-hidden="true">T+</strong>
          <span className="brand-word"><strong>TOKYO PLUS</strong><small>BOGOTÁ</small></span>
        </a>
        <div className="footer-col">
          <p className="footer-line">{c.footerTagline}</p>
          <address className="footer-address">
            <span>{ADDRESS.unit}</span>
            <span>{ADDRESS.street}</span>
            <span>{ADDRESS.city}</span>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              {isEs ? "Ver en Google Maps" : "View on Google Maps"}
            </a>
          </address>
          <p><a href={SITE.domain} rel="noopener noreferrer">{SITE.domain.replace("https://", "")}</a></p>
        </div>
        <div className="footer-col">
          <div className="whatsapp-badge">
            <WhatsAppIcon className="whatsapp-icon" />
            <span className="whatsapp-name">WhatsApp</span>
            <span className="whatsapp-number">{HOSPITRI_WHATSAPP.display}</span>
          </div>
          <a href={`https://wa.me/${HOSPITRI_WHATSAPP.phone}?text=${encodeURIComponent(c.finalBody)}`} target="_blank" rel="noopener noreferrer">
            {isEs ? "Escríbenos por WhatsApp" : "Message us on WhatsApp"}
          </a>
          <a href={`https://wa.me/${HOSPITRI_WHATSAPP.phone}?text=${encodeURIComponent(c.bookingDirectMessage)}`} target="_blank" rel="noopener noreferrer">{c.trustDirect}</a>
        </div>
        <p className="footer-rights">© {new Date().getFullYear()} {c.footerRights}</p>
      </footer>

      <p className="site-watermark">
        <span>{isEs ? "Creado por" : "Created by"}</span>{" "}
        <a href="https://dogweb.lat" target="_blank" rel="noopener noreferrer">dogweb.lat</a>
      </p>

              {lightbox !== null && (() => {
          const list = lightbox.kind === "showcase" ? showcase : photos;
          return (
            <Lightbox
              blocks={list}
              index={lightbox.index}
              onClose={() => setLightbox(null)}
              onPrev={() => setLightbox((cur) => (cur ? { ...cur, index: (cur.index - 1 + list.length) % list.length } : cur))}
              onNext={() => setLightbox((cur) => (cur ? { ...cur, index: (cur.index + 1) % list.length } : cur))}
              ctaLabel={c.heroPrimary}
              ctaHref={SITE.bookingUrl}
            />
          );
        })()}

<a
        className="floating-whatsapp"
        href={`https://wa.me/${HOSPITRI_WHATSAPP.phone}?text=${encodeURIComponent(c.finalBody)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isEs ? "Contactar a Tokyo Plus por WhatsApp" : "Contact Tokyo Plus on WhatsApp"}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.4A10 10 0 1 0 12 2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8.5 8.2c.3-.6.6-.6 1-.6h.7c.3 0 .6 0 .9.7l.7 1.7c.1.3 0 .5-.2.7l-.5.6c.3.6.7 1.1 1.2 1.6.5.5 1 .9 1.6 1.2l.6-.5c.2-.2.4-.2.7-.1l1.7.7c.7.3.7.6.7.9v.7c0 .4-.3.8-.7 1-.3.2-.7.3-1.1.2-1.3-.4-4.7-1.8-6.7-4.4-1.7-2.1-1.9-4-.9-5.3Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  );
}
