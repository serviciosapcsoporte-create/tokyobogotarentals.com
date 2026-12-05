import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  SITE,
  apartments,
  amenities,
  bookingWaLink,
  copy,
  gallery,
  landings,
  waLink,
  type Locale,
} from "./content";

const HERO_ALT_ES =
  "Vista exterior del edificio Tokyo Plus con apartamentos estudio amoblados en Chicó, Bogotá";
const HERO_ALT_EN =
  "Exterior of the Tokyo Plus building with furnished studio apartments in Chicó, Bogotá";

function setMeta(selector: string, content: string, attr: "name" | "property" = "name") {
  const el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${selector}"]`);
  if (el) el.content = content;
}

type FactBlock = { id: string; label: string; items: readonly string[] };

function FactTabs({
  blocks,
  eyebrow,
  title,
}: {
  blocks: readonly FactBlock[];
  eyebrow: string;
  title: string;
}) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function onKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const last = blocks.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = active === last ? 0 : active + 1;
    else if (event.key === "ArrowLeft") next = active === 0 ? last : active - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section className="section section-facts" id="ficha" aria-labelledby="facts-title">
      <div className="section-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id="facts-title">{title}</h2>
      </div>
      <div className="facts-tabs" role="tablist" aria-label={title} onKeyDown={onKeyDown}>
        {blocks.map((block, i) => (
          <button
            key={block.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`facts-tab-${block.id}`}
            className="facts-tab"
            aria-selected={i === active}
            aria-controls={`facts-panel-${block.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {block.label}
          </button>
        ))}
      </div>
      {blocks.map((block, i) => (
        <div
          key={block.id}
          role="tabpanel"
          id={`facts-panel-${block.id}`}
          className="facts-panel"
          aria-labelledby={`facts-tab-${block.id}`}
          tabIndex={0}
          hidden={i !== active}
        >
          <ul className="facts-list">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default function App() {
  const [locale, setLocale] = useState<Locale>("es");
  const [menuOpen, setMenuOpen] = useState(false);
  const [guidesOpen, setGuidesOpen] = useState(false);
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const c = copy[locale];
  const isEs = locale === "es";
  const tx = (es: string, en: string) => (isEs ? es : en);
  const hasValidDates = Boolean(arrival && departure && departure > arrival);
  const guestLabel = c.guestOptions[Number(guests) - 1] ?? c.guestOptions[1];
  const bookingWhatsappHref = bookingWaLink(
    hasValidDates ? c.bookingMessage(arrival, departure, guestLabel) : c.bookingWaMessage,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = isEs
      ? "Tokyo Plus – Apartamentos tipo estudio amoblados en Bogotá"
      : "Tokyo Plus – Furnished Studio Apartments in Bogotá";
    const description = isEs
      ? "Modernos apartamentos tipo estudio amoblados en Tokyo Plus, Bogotá, que ofrecen alojamiento para viajeros de negocios, turistas y estadías prolongadas."
      : "Modern furnished studio apartments at Tokyo Plus, Bogotá, offering accommodation for business travelers, tourists and extended stays.";
    setMeta("description", description);
    setMeta("og:title", document.title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:locale", isEs ? "es_CO" : "en_US", "property");
  }, [locale, isEs]);

  useEffect(() => {
    if (lightbox === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight") setLightbox((i) => (i === null ? i : (i + 1) % gallery.length));
      if (event.key === "ArrowLeft") setLightbox((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length));
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (arrival && departure && departure <= arrival) {
      const input = event.currentTarget.elements.namedItem("departure") as HTMLInputElement;
      input.setCustomValidity(c.dateError);
      input.reportValidity();
      return;
    }
    // Hospitri recibe fechas y huéspedes por POST, no por URL: se abre la ficha limpia.
    window.open(SITE.hospitri, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="site-shell">
      <p className="announcement">{c.announcement}</p>

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Tokyo Plus Bogotá — inicio">
          <strong className="brand-mark" aria-hidden="true">T+</strong>
          <span className="brand-word">
            <strong>TOKYO PLUS</strong>
            <small>BOGOTÁ</small>
          </span>
        </a>

        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label={isEs ? "Navegación principal" : "Main navigation"}>
          <a href="/apartamentos/" onClick={() => setMenuOpen(false)}>{c.navApartamentos}</a>
          <a href="/co-working/" onClick={() => setMenuOpen(false)}>{c.navCoworking}</a>
          <div className={`nav-guides${guidesOpen ? " is-open" : ""}`}>
            <button
              type="button"
              className="nav-guides-toggle"
              aria-expanded={guidesOpen}
              aria-controls="nav-guides-panel"
              onClick={() => setGuidesOpen(!guidesOpen)}
            >
              {c.navGuias} <span aria-hidden="true">▾</span>
            </button>
            <ul id="nav-guides-panel" className="nav-guides-panel">
              {c.guestLinks.map(([label, path]) => (
                <li key={path}><a href={path} onClick={() => { setGuidesOpen(false); setMenuOpen(false); }}>{label}</a></li>
              ))}
            </ul>
          </div>
          <a href="/propietarios/" onClick={() => setMenuOpen(false)}>{c.navPropietarios}</a>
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
            href={SITE.hospitri}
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
              src="/images/hero/hero-edificio-tokyo-plus-chico-norte-1920x1080.webp"
              srcSet="/images/hero/hero-edificio-tokyo-plus-chico-norte-960x540.webp 960w, /images/hero/hero-edificio-tokyo-plus-chico-norte-1280x720.webp 1280w, /images/hero/hero-edificio-tokyo-plus-chico-norte-1920x1080.webp 1920w"
              sizes="100vw"
              alt={tx(HERO_ALT_ES, HERO_ALT_EN)}
              width={1920}
              height={1080}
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
              <p className="hero-lead">{c.heroLead}</p>
              <div className="hero-actions">
                <a
                  className="btn btn-primary"
                  href={SITE.hospitri}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {c.heroPrimary}
                </a>
                <a className="btn btn-quiet" href="#apartamentos">{c.heroSecondary} <span aria-hidden="true">↗</span></a>
              </div>
              <p className="hero-note">{c.heroNote}</p>
            </div>
          </div>
        </section>

        <section className="booking-wrap" id="disponibilidad" aria-label={c.bookingTitle}>
          <form className="booking-panel" onSubmit={submitInquiry}>
            <p className="booking-heading">
              {c.bookingTitle}
              <span className="booking-price">{c.bookingPrice}</span>
            </p>
            <label className="booking-field">
              <small>{c.checkIn}</small>
              <input
                aria-label={c.checkIn}
                type="date"
                name="arrival"
                value={arrival}
                onChange={(e) => setArrival(e.currentTarget.value)}
              />
            </label>
            <label className="booking-field">
              <small>{c.checkOut}</small>
              <input
                aria-label={c.checkOut}
                type="date"
                name="departure"
                value={departure}
                onChange={(e) => {
                  e.currentTarget.setCustomValidity("");
                  setDeparture(e.currentTarget.value);
                }}
              />
            </label>
            <label className="booking-field">
              <small>{c.guests}</small>
              <select
                aria-label={c.guests}
                name="guests"
                value={guests}
                onChange={(e) => setGuests(e.currentTarget.value)}
              >
                {c.guestOptions.map((option, i) => <option value={i + 1} key={option}>{option}</option>)}
              </select>
            </label>
            <div className="booking-actions">
              <button type="submit" className="btn btn-primary btn-submit">{c.heroPrimary}</button>
              <a
                className="btn btn-quiet btn-submit"
                href={bookingWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {c.bookingWaCta} <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="booking-note">{c.bookingNote}</p>
          </form>
        </section>

        <FactTabs blocks={c.factBlocks} eyebrow={c.factsEyebrow} title={c.factsTitle} />

        {/* 2. PROPUESTA DE VALOR + AMENIDADES */}
                <section className="section section-amenities" id="amenidades" aria-labelledby="amenities-title">
          <div className="section-heading">
            <p className="eyebrow">{c.amenitiesEyebrow}</p>
            <h2 id="amenities-title">{c.amenitiesTitle}</h2>
            <p className="section-intro">{c.amenitiesBody}</p>
          </div>
          <div className="amenities-grid">
            {amenities.map((a) => (
              <article className="amenity-card" key={a.id}>
                {a.image ? (
                  <figure className="amenity-media">
                    <img src={a.image} alt={tx(a.alt, a.altEn)} loading="lazy" decoding="async" width={1200} height={800} />
                  </figure>
                ) : (
                  <p className="amenity-icon" aria-hidden="true">{a.icon}</p>
                )}
                <h3>{tx(a.title, a.titleEn)}</h3>
                <p>{tx(a.body, a.bodyEn)}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 3. COLECCIÓN DE APARTAMENTOS */}
        <section className="section section-apartments" id="apartamentos" aria-labelledby="apartments-title">
          <div className="section-heading">
            <p className="eyebrow">{c.apartmentsEyebrow}</p>
            <h2 id="apartments-title">{c.apartmentsTitle}</h2>
            <p className="section-intro">{c.apartmentsBody}</p>
          </div>
          <div className="apartments-grid">
            {apartments.map((a) => (
              <article className="apartment-card" key={a.id}>
                <figure className="apartment-media">
                  <img src={a.image} alt={tx(a.alt, a.altEn)} loading="lazy" decoding="async" width={1200} height={800} />
                  <span className="apartment-badge">{tx(a.kind, a.kindEn)}</span>
                </figure>
                <div className="apartment-body">
                  <h3>{tx(a.name, a.nameEn)}</h3>
                  <p className="apartment-guests">{tx(a.guests, a.guestsEn)}</p>
                  <ul className="chip-list">
                    {a.features.map((f, i) => <li key={f}>{tx(f, a.featuresEn[i])}</li>)}
                  </ul>
                  <div className="apartment-actions">
                    <a href="/apartamentos/" className="text-link">{c.viewApartment} <span aria-hidden="true">↗</span></a>
                    <a className="btn btn-primary btn-sm" href={waLink(tx(a.name, a.nameEn))} rel="noopener noreferrer">{c.bookDirect}</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. GALERÍA INTERACTIVA */}
        <section className="section section-gallery" id="galeria" aria-labelledby="gallery-title">
          <div className="section-heading">
            <p className="eyebrow">{c.galleryEyebrow}</p>
            <h2 id="gallery-title">{c.galleryTitle}</h2>
            <p className="section-intro">{c.galleryBody}</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((photo, index) => (
              <button
                type="button"
                className="gallery-card"
                key={photo.src}
                onClick={() => setLightbox(index)}
                aria-label={`${c.galleryOpen}: ${tx(photo.caption, photo.captionEn)}`}
              >
                <figure className="gallery-media">
                  <img
                    src={photo.src}
                    alt={tx(photo.alt, photo.altEn)}
                    loading="lazy"
                    decoding="async"
                    width={1600}
                    height={1067}
                  />
                </figure>
                <div className="gallery-card-copy">
                  <p className="gallery-card-title">{tx(photo.caption, photo.captionEn)}</p>
                  <p className="gallery-card-text">{tx(photo.body, photo.bodyEn)}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {lightbox !== null && gallery[lightbox] && (
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={tx(gallery[lightbox].caption, gallery[lightbox].captionEn)}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightbox(null);
            }}
          >
            <div className="lightbox-panel">
              <div className="lightbox-top">
                <p className="lightbox-counter">{lightbox + 1} / {gallery.length}</p>
                <button type="button" className="lightbox-close" onClick={() => setLightbox(null)} aria-label={c.galleryClose}>
                  <span aria-hidden="true">×</span>
                </button>
              </div>
              <figure className="lightbox-figure">
                <img
                  src={gallery[lightbox].src}
                  alt={tx(gallery[lightbox].alt, gallery[lightbox].altEn)}
                  decoding="async"
                />
              </figure>
              <div className="lightbox-copy">
                <p className="lightbox-title">{tx(gallery[lightbox].caption, gallery[lightbox].captionEn)}</p>
                <p className="lightbox-text">{tx(gallery[lightbox].body, gallery[lightbox].bodyEn)}</p>
                <div className="lightbox-actions">
                  <a className="btn btn-primary btn-sm" href={SITE.hospitri} target="_blank" rel="noopener noreferrer">
                    {c.heroPrimary}
                  </a>
                  <a className="btn btn-quiet btn-sm" href={bookingWhatsappHref} target="_blank" rel="noopener noreferrer">
                    {c.bookingWaCta}
                  </a>
                </div>
              </div>
              <div className="lightbox-nav">
                <button
                  type="button"
                  className="lightbox-nav-btn"
                  onClick={() => setLightbox((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length))}
                  aria-label={c.galleryPrev}
                >
                  <span aria-hidden="true">‹</span>
                </button>
                <button
                  type="button"
                  className="lightbox-nav-btn"
                  onClick={() => setLightbox((i) => (i === null ? i : (i + 1) % gallery.length))}
                  aria-label={c.galleryNext}
                >
                  <span aria-hidden="true">›</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 5. UBICACIÓN Y GUÍA LOCAL */}
                <section className="section section-location" id="guia-chico" aria-labelledby="location-title">
          <figure className="location-media">
            <img
              src="/images/entorno/vista-urbana-chico-norte-desde-terraza.webp"
              alt={tx("Vista de Chicó Norte, Bogotá, desde la terraza de Tokyo Plus", "View of Chicó Norte, Bogotá, from the Tokyo Plus terrace")}
              loading="lazy"
              decoding="async"
              width={1400}
              height={933}
            />
            <figcaption>CHICÓ NORTE · BOGOTÁ, COLOMBIA</figcaption>
          </figure>
          <div className="location-copy">
            <p className="eyebrow">{c.locationEyebrow}</p>
            <h2 id="location-title">{c.locationTitle}</h2>
            <p className="section-intro">{c.locationBody}</p>
            <ul className="tick-list">
              {c.locationPoints.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <h3>{c.guideTitle}</h3>
            <ul className="guide-list">
              {c.guide.map(([q, a]) => (
                <li key={q}>
                  <details>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. PRUEBA SOCIAL VERIFICABLE (sin testimonios inventados) */}
        <section className="section section-trust" aria-labelledby="trust-title">
          <div className="trust-inner">
            <p className="eyebrow">{c.trustEyebrow}</p>
            <h2 id="trust-title">{c.trustTitle}</h2>
            <p className="section-intro">{c.trustBody}</p>
            <a className="btn btn-outline" href={SITE.airbnb} target="_blank" rel="noopener noreferrer">
              {c.trustAirbnb} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

                {/* 7. GUÍA DEL HUÉSPED (enlaces operativos, fuera del menú de ventas) */}
                {/* CENTRO DE GUÍAS LOCALES: sin enlaces salientes, vuelve a #apartamentos */}
                {/* FAQ */}
                        <section className="section section-guides" aria-labelledby="guides-title">
          <div className="section-heading">
            <p className="eyebrow">{c.guideEyebrow}</p>
            <h2 id="guides-title">{c.hubTitle}</h2>
            <p className="section-intro">{c.guideBody}</p>
          </div>
          <ul className="guest-links">
            {c.guestLinks.map(([label, path]) => (
              <li key={path}>
                <a href={path}>{label} <span aria-hidden="true">↗</span></a>
              </li>
            ))}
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
          <p>Chicó Norte (Chapinero), Bogotá D.C., Colombia</p>
          <p><a href={SITE.domain} rel="noopener noreferrer">{SITE.domain.replace("https://", "")}</a></p>
        </div>
        <div className="footer-col">
          <a href={waLink(c.finalBody)} target="_blank" rel="noopener noreferrer">WhatsApp · +1 787 434 3424</a>
          {c.legal.map((label) => (
            <a key={label} href="/politicas/">{label}</a>
          ))}
          <span className="footer-label">{isEs ? "Explora por necesidad" : "Explore by need"}</span>
          {landings.map((l) => (
            <a key={l.slug} href={`/${l.slug}/`}>{tx(l.es, l.en)}</a>
          ))}
        </div>
        <p className="footer-rights">© {new Date().getFullYear()} {c.footerRights}</p>
      </footer>

      <a
        className="floating-whatsapp"
        href={waLink(c.finalBody)}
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
