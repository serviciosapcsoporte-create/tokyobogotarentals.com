/**
 * APC-008 · Tokyo Plus Bogotá
 * Colector de SERPs reales de Google (Colombia / español).
 *
 * Uso: node serp_colector.js [entrada.json] [salida.json]
 * - Guarda progreso tras cada keyword (se puede reanudar).
 * - Nueva pestaña por keyword para evitar frames colgados.
 */
const fs = require('fs');
const puppeteer = require('C:/Users/pc/node_modules/puppeteer');

const IN = process.argv[2] || 'keywords_input.json';
const OUT = process.argv[3] || 'serp_results.json';
const GL = process.env.SERP_GL || 'co';
const HL = process.env.SERP_HL || 'es';
const DELAY_MS = Number(process.env.SERP_DELAY || 2600);
const MAX_FAILS = Number(process.env.SERP_MAX_FAILS || 8);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

const EXTRACT = () => {
  const blocks = Array.from(document.querySelectorAll('div#rso > div, div#search div.MjjYud'));
  const items = [];
  const seen = new Set();
  for (const b of blocks) {
    const h3 = b.querySelector('h3');
    if (!h3) continue;
    const a = h3.closest('a');
    const citeEl = b.querySelector('cite');
    const title = h3.innerText.replace(/\s+/g, ' ').trim();
    const cite = citeEl ? citeEl.innerText.replace(/\s+/g, ' ').trim() : '';
    const href = a ? a.getAttribute('href') || '' : '';
    const key = title + '|' + cite;
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({ title, cite, href });
  }
  const txt = document.body.innerText;
  const feats = [];
  if (/People also ask|La gente también pregunta/i.test(txt)) feats.push('people_also_ask');
  if (/Resultados de lugares|Resultados del mapa/i.test(txt)) feats.push('local_pack');
  if (/Anuncios|Patrocinado|Sponsored/i.test(txt)) feats.push('ads');
  if (/Preguntas relacionadas|Búsquedas relacionadas/i.test(txt)) feats.push('related');
  return { items, feats, head: txt.slice(0, 200) };
};

async function openPage(browser) {
  const page = await browser.newPage();
  await page.setUserAgent(UA);
  await page.setExtraHTTPHeaders({ 'Accept-Language': 'es-CO,es;q=0.9,en;q=0.8' });
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false });
    Object.defineProperty(navigator, 'languages', { get: () => ['es-CO', 'es', 'en'] });
  });
  await page.setGeolocation({ latitude: 4.676, longitude: -74.048 });
  await page.emulateTimezone('America/Bogota');
  page.setDefaultNavigationTimeout(40000);
  return page;
}

function newBrowser() {
  return puppeteer.launch({
    headless: true,
    protocolTimeout: 60000,
    args: [
      '--no-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--lang=es-CO',
      '--disable-dev-shm-usage',
    ],
    defaultViewport: { width: 1366, height: 950 },
  });
}

(async () => {
  const { keywords } = JSON.parse(fs.readFileSync(IN, 'utf8'));
  const state = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { results: [] };
  const done = new Map(state.results.map((r) => [r.keyword, r]));
  let browser = await newBrowser();
  let fails = 0;

  for (let i = 0; i < keywords.length; i++) {
    const kw = keywords[i];
    if (done.has(kw) && done.get(kw).ok) {
      console.log(`[${i + 1}/${keywords.length}] (ya hecha) ${kw}`);
      continue;
    }

    const entry = { keyword: kw, position: i + 1, ok: false, organic: [], features: [], note: '' };
    let page = null;

    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        page = await openPage(browser);
        const url = `https://www.google.com/search?q=${encodeURIComponent(kw)}&num=10&hl=${HL}&gl=${GL}&pws=0`;
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 40000 });
        await sleep(1500);
        const raw = await page.evaluate(EXTRACT);

        const DOM_RE = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9-]+)*\.[a-z]{2,10}$/i;
        const clean = [];
        for (const it of raw.items) {
          let dom = '';
          const m = it.cite.match(/^(?:https?:\/\/)?([^\/\s›]+)/i);
          if (m) dom = m[1].replace(/^www\./i, '').toLowerCase();
          if (!DOM_RE.test(dom)) {
            dom = '';
            if (it.href.startsWith('http')) {
              try {
                dom = new URL(it.href).hostname.replace(/^www\./i, '').toLowerCase();
              } catch {}
            }
          }
          if (!dom || !DOM_RE.test(dom) || /google\./.test(dom)) continue;
          clean.push({ pos: clean.length + 1, domain: dom, title: it.title, cite: it.cite.slice(0, 90) });
          if (clean.length >= 10) break;
        }

        if (/unusual traffic|tráfico inusual|recaptcha/i.test(raw.head)) {
          entry.note = 'BLOQUEADO';
          fails++;
          throw new Error('bloqueo');
        }
        entry.organic = clean;
        entry.features = raw.feats;
        entry.ok = clean.length > 0;
        if (!entry.ok) entry.note = 'sin resultados organicos';
        break;
      } catch (e) {
        entry.note = 'ERROR: ' + String(e.message).slice(0, 100);
        try {
          if (page) await page.close();
        } catch {}
        page = null;
        if (/bloqueo|detached|Target closed|Session closed/i.test(entry.note)) {
          try {
            await browser.close();
          } catch {}
          browser = await newBrowser();
        }
        await sleep(4000 * attempt);
      }
    }
    try {
      if (page) await page.close();
    } catch {}

    const top = entry.organic.slice(0, 3).map((o) => `${o.pos}.${o.domain}`);
    console.log(`[${i + 1}/${keywords.length}] ${kw} -> ${entry.ok ? top.join(' | ') : entry.note}`);

    done.set(kw, entry);
    state.results = [...done.values()].sort((a, b) => a.position - b.position);
    state.generated = new Date().toISOString();
    state.gl = GL;
    state.hl = HL;
    fs.writeFileSync(OUT, JSON.stringify(state, null, 2), 'utf8');

    if (fails >= MAX_FAILS) {
      console.log('!! Demasiados bloqueos, deteniendo. Reanudar más tarde.');
      break;
    }
    await sleep(DELAY_MS + Math.floor(Math.random() * 900));
  }

  try {
    await browser.close();
  } catch {}
  console.log(`\nOK -> ${OUT} (${state.results.length} keywords guardadas)`);
})();
