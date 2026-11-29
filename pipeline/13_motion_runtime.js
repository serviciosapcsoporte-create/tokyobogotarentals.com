const fs = require("fs");
const puppeteer = require("C:/Users/pc/node_modules/puppeteer");

const OUT = "motion_runtime.json";

(async () => {
  const b = await puppeteer.launch({ headless: true, args: ["--no-sandbox"] });
  const p = await b.newPage();
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await p.goto("http://127.0.0.1:4321/", { waitUntil: "networkidle2", timeout: 60000 });
  await p.evaluate(() => document.querySelector(".menu-toggle").click());

  const normal = await p.evaluate(() => {
    const h = (s) => {
      const el = document.querySelector(s);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return r.height > 0 && getComputedStyle(el).display !== "none" ? Math.round(r.height) : null;
    };
    const cs = (s) => getComputedStyle(document.querySelector(s));
    return {
      touch: {
        menuToggle: h(".menu-toggle"),
        langButton: h(".lang-switch button"),
        navLink: h(".main-nav a"),
        guestLink: h(".guest-links a"),
        heroBtn: h(".hero-actions .btn"),
        floatingWA: h(".floating-whatsapp"),
      },
      transicion: {
        btn: cs(".btn").transitionDuration,
        propiedadesBtn: cs(".btn").transitionProperty,
        amenity: cs(".amenity-card").transitionDuration,
        wa: cs(".floating-whatsapp").transitionDuration,
      },
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
    };
  });

  const client = await p.target().createCDPSession();
  await client.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  const reducido = await p.evaluate(() => {
    const cs = getComputedStyle(document.querySelector(".btn"));
    return {
      propiedad: cs.transitionProperty,
      duracion: cs.transitionDuration,
      scroll: getComputedStyle(document.documentElement).scrollBehavior,
    };
  });

  fs.writeFileSync(OUT, JSON.stringify({ normal, reducido }, null, 2), "utf8");
  console.log("OK ->", OUT);
  await b.close();
})();
