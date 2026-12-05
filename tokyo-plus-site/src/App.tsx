import { useEffect, useState } from "react";
import {
  SITE,
  apartments,
  amenities,
  copy,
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



type Showcase = { id: string; eyebrow: string; title: string; body: string; items: readonly string[]; src: string; alt: string };

function ShowcaseBlock({ block, index, onOpen, reverse }: { block: Showcase; index: number; onOpen: (i: number) => void; reverse: boolean }) {
  return (
    <section className={`section showcase${reverse ? " is-reverse" : ""}`} id={`bloque-${block.id}`} aria-labelledby={`showcase-${block.id}-title`}>
      <div className="showcase-inner">
        <button type="button" className="showcase-media" onClick={() => onOpen(index)} aria-label={`Ampliar imagen: ${block.title}`}>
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

function Lightbox({ blocks, index, onClose, onPrev, onNext, ctaLabel, waLabel, waHref, hospitri }: { blocks: readonly Showcase[]; index: number; onClose: () => void; onPrev: () => void; onNext: () => void; ctaLabel: string; waLabel: string; waHref: string; hospitri: string }) {
  const block = blocks[index];
  if (!block) return null;
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={block.title} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="lightbox-panel">
        <div className="lightbox-top">
          <p className="lightbox-counter">{index + 1} / {blocks.length}</p>
          <button type="button" className="lightbox-close" onClick={onClose} aria-label="Cerrar">×</button>
        </div>
        <figure className="lightbox-figure">
          <img src={block.src} alt={block.alt} />
        </figure>
        <div className="lightbox-copy">
          <p className="eyebrow">{block.eyebrow}</p>
          <h3 className="lightbox-title">{block.title}</h3>
          <p className="lightbox-text">{block.body}</p>
          <div className="lightbox-actions">
            <a className="btn btn-primary btn-sm" href={hospitri} target="_blank" rel="noopener noreferrer">{ctaLabel}</a>
            <a className="btn btn-quiet btn-sm" href={waHref} target="_blank" rel="noopener noreferrer">{waLabel}</a>
          </div>
        </div>
        <div className="lightbox-nav">
          <button type="button" className="lightbox-nav-btn" onClick={onPrev} aria-label="Anterior">‹</button>
          <button type="button" className="lightbox-nav-btn" onClick={onNext} aria-label="Siguiente">›</button>
        </div>
      </div>
    </div>
  );
}
export default function App() {
  const [locale, setLocale] = useState<Locale>("es");
  const [menuOpen, setMenuOpen] = useState(false);
  const [guidesOpen, setGuidesOpen] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const c = copy[locale];
  const isEs = locale === "es";
  const tx = (es: string, en: string) => (isEs ? es : en);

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

  const showcase = c.showcaseBlocks;
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? i : (i + 1) % showcase.length));
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? i : (i - 1 + showcase.length) % showcase.length));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [lightbox, showcase.length]);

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
              <h2 className="hero-lead">{c.heroLead}</h2>
              <div className="hero-actions">
                <a
                  className="btn btn-primary"
                  href={SITE.hospitri}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {c.heroPrimary}
                </a>
                <a className="btn btn-quiet" href="#bloque-estudio">{c.heroSecondary} <span aria-hidden="true">↗</span></a>
              </div>
              <p className="hero-note">{c.heroNote}</p>
            </div>
          </div>
        </section>

        {showcase[0] && <ShowcaseBlock block={showcase[0]} index={0} onOpen={setLightbox} reverse={false} />}


        {showcase[1] && <ShowcaseBlock block={showcase[1]} index={1} onOpen={setLightbox} reverse={true} />}


        {showcase[2] && <ShowcaseBlock block={showcase[2]} index={2} onOpen={setLightbox} reverse={false} />}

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

        {showcase[3] && <ShowcaseBlock block={showcase[3]} index={3} onOpen={setLightbox} reverse={true} />}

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

              {lightbox !== null && (
          <Lightbox
            blocks={showcase}
            index={lightbox}
            onClose={() => setLightbox(null)}
            onPrev={() => setLightbox((i) => (i === null ? i : (i - 1 + showcase.length) % showcase.length))}
            onNext={() => setLightbox((i) => (i === null ? i : (i + 1) % showcase.length))}
            ctaLabel={c.heroPrimary}
            waLabel="WhatsApp"
            waHref={waLink(c.finalBody)}
            hospitri={SITE.hospitri}
          />
        )}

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
