/**
 * APC-008 · Auditoría de la web nueva (muestra) + capturas.
 *
 * Uso:
 *   node auditar_sitio.js <url> [salida.json] [carpeta_png]
 *
 * Extrae del DOM ya renderizado (la muestra es una SPA: el HTML crudo no sirve):
 * title, description, lang, jerarquía de encabezados, JSON-LD, imágenes sin alt,
 * enlaces placeholder, peso de imágenes y cobertura de las keywords del plan.
 */
const fs = require("fs");
const path = require("path");
const puppeteer = require("C:/Users/pc/node_modules/puppeteer");

const URL_ = process.argv[2] || "http://127.0.0.1:4321/";
const OUT = process.argv[3] || "sitio_nuevo_audit.json";
const PNG = process.argv[4] || "capturas";

const KEYWORDS = [
  "apartamentos amoblados en bogotá",
  "apartamentos por días",
  "apartamentos por meses",
  "apartahotel",
  "hotel boutique",
  "chicó norte",
  "coworking",
  "gimnasio",
  "terraza",
  "cerca al aeropuerto",
  "titan plaza",
  "reserva",
];

(async () => {
  fs.mkdirSync(PNG, { recursive: true });
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
    defaultViewport: { width: 1440, height: 900 },
  });

  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 200)));
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message.slice(0, 200)));

  await page.goto(URL_, { waitUntil: "networkidle2", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1200));

  const data = await page.evaluate(() => {
    const txt = document.body.innerText.replace(/\s+/g, " ").trim();
    // textContent incluye el contenido de <details> cerrados, que sí se indexa.
    const txtAll = (document.body.textContent || "").replace(/\s+/g, " ").trim();
    const imgs = Array.from(document.images).map((i) => ({
      src: i.currentSrc || i.src,
      alt: i.alt || "",
      w: i.naturalWidth,
      h: i.naturalHeight,
    }));
    const links = Array.from(document.querySelectorAll("a")).map((a) => ({
      href: a.getAttribute("href") || "",
      text: (a.innerText || "").replace(/\s+/g, " ").trim().slice(0, 60),
    }));
    const ld = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(
      (s) => {
        try {
          const j = JSON.parse(s.textContent);
          const types = [];
          const add = (t) => {
            if (Array.isArray(t)) t.forEach(add);
            else if (t) types.push(t);
          };
          add(j["@type"]);
          if (Array.isArray(j["@graph"])) j["@graph"].forEach((x) => add(x && x["@type"]));
          return types.join(", ") || "?";
        } catch {
          return "INVALIDO";
        }
      }
    );
    const meta = (n) =>
      (document.querySelector(`meta[name="${n}"]`) || {}).content || "";
    const og = (p) =>
      (document.querySelector(`meta[property="${p}"]`) || {}).content || "";
    return {
      title: document.title,
      description: meta("description"),
      robots: meta("robots"),
      lang: document.documentElement.lang,
      canonical: (document.querySelector('link[rel="canonical"]') || {}).href || "",
      ogTitle: og("og:title"),
      ogImage: og("og:image"),
      h1: Array.from(document.querySelectorAll("h1")).map((h) => h.innerText.trim()),
      h2: Array.from(document.querySelectorAll("h2")).map((h) => h.innerText.trim()),
      h3count: document.querySelectorAll("h3").length,
      guias: document.querySelectorAll(".section-guides .guest-links a").length,
      words: txtAll.split(/\s+/).filter(Boolean).length,
      text: txtAll,
      textVisible: txt,
      textSample: txtAll.slice(0, 4000),
      imgs,
      links,
      jsonld: ld,
    };
  });

  // capturas: primero se recorre la página para que las imágenes lazy se carguen
  const alto = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < alto; y += 600) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await new Promise((r) => setTimeout(r, 120));
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 600));

  // re-medir las imágenes ya cargadas (antes del scroll las lazy daban 0x0)
  data.imgs = await page.evaluate(() =>
    Array.from(document.images).map((i) => ({
      src: i.currentSrc || i.src,
      alt: i.alt || "",
      w: i.naturalWidth,
      h: i.naturalHeight,
    }))
  );

  await page.screenshot({ path: path.join(PNG, "desktop-hero.png") });
  await page.screenshot({ path: path.join(PNG, "desktop-full.png"), fullPage: true });

  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: path.join(PNG, "mobile-hero.png") });
  await page.screenshot({ path: path.join(PNG, "mobile-full.png"), fullPage: true });

  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const low = norm(data.text + " " + data.title + " " + data.description);
  const kw = KEYWORDS.map((k) => ({ keyword: k, presente: low.includes(norm(k)) }));

  const sinAlt = data.imgs.filter((i) => !i.alt.trim());
  const placeholder = data.links.filter(
    (l) => /^https?:\/\/(www\.)?(instagram|facebook|tiktok|youtube)\.com\/?$/.test(l.href)
  );
  const internos = data.links.filter((l) => l.href.startsWith("#") || l.href.startsWith("/"));

  const out = {
    url: URL_,
    fecha: new Date().toISOString(),
    ...data,
    text: undefined,
    textSample: data.textSample,
    resumen: {
      title_len: data.title.length,
      desc_len: data.description.length,
      h1_count: data.h1.length,
      h2_count: data.h2.length,
      palabras: data.words,
      imagenes: data.imgs.length,
      imagenes_sin_alt: sinAlt.length,
      imagenes_rotas: data.imgs.filter((i) => i.w === 0).length,
      jsonld: data.jsonld.length,
      enlaces_placeholder: placeholder.map((p) => p.href),
      enlaces_legacy: data.links.filter((l) => l.href.includes("tokyoplusbogota.com")).map((l) => l.href),
      guias_locales: data.guias,
      enlaces_internos: internos.length,
      errores_consola: errors,
      keywords_presentes: kw.filter((k) => k.presente).length,
      keywords_total: kw.length,
    },
    keywords: kw,
    imagenes_detalle: data.imgs.map((i) => ({ ...i, sin_alt: !i.alt.trim() })),
  };

  fs.writeFileSync(OUT, JSON.stringify(out, null, 2), "utf8");
  console.log("OK ->", OUT);
  console.log("capturas ->", PNG);
  console.log(JSON.stringify(out.resumen, null, 2));
  await browser.close();
})();
