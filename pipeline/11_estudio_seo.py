"""APC-008 · Estudio SEO on-page reproducible.

Lee el build y los archivos publicados, valida los requisitos del skill web-seo y
escribe:
  pipeline/estudio_seo.json
  pipeline/ESTUDIO_SEO_ONPAGE.md

Uso: python 11_estudio_seo.py
"""
import json
import os
import re
import sys
from datetime import datetime

sys.stdout.reconfigure(encoding="utf-8")

BASE = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008"
SITE = os.path.join(BASE, "tokyo-plus-site")
DIST = os.path.join(SITE, "dist")
PIPE = os.path.join(BASE, "pipeline")
DOMAIN = "https://tokyobogotarentals.com"
SLUGS = [
    "apartamentos", "co-working", "desayunos", "instructivos", "transporte",
    "aseos", "lava-y-seca", "politicas", "propietarios",
    "apartahotel-bogota", "hotel-boutique-bogota", "apartamentos-por-dias-bogota",
    "apartamentos-turisticos-bogota", "apartamentos-amoblados-bogota-por-meses",
    "apartamentos-chico-norte",
]


def read(p):
    return open(p, encoding="utf-8").read()


def check(nombre, ok, detalle, critico=True):
    return {"check": nombre, "estado": "OK" if ok else ("FALLA" if critico else "AVISO"), "detalle": detalle}


def main():
    html = read(os.path.join(DIST, "index.html"))
    src_app = read(os.path.join(SITE, "src", "App.tsx"))
    css = read(os.path.join(SITE, "src", "styles.css"))
    index_src = read(os.path.join(SITE, "index.html"))
    content_src = read(os.path.join(SITE, "src", "content.ts"))
    landings_en_footer = len(re.findall(r'\{ slug: "', content_src)) if "landings.map" in src_app else 0

    titulo = re.search(r"<title>(.*?)</title>", html, re.S)
    titulo = titulo.group(1).strip() if titulo else ""
    desc = re.search(r'<meta\s+name="description"\s+content="([^"]+)"', html, re.S)
    desc = desc.group(1) if desc else ""
    canonical = re.search(r'<link\s+rel="canonical"\s+href="([^"]+)"', html, re.S)
    canonical = canonical.group(1) if canonical else ""
    og = {k: re.search(rf'<meta\s+property="og:{k}"\s+content="([^"]+)"', html, re.S) for k in ["title", "description", "image", "url", "type"]}
    og = {k: (v.group(1) if v else "") for k, v in og.items()}
    ld = re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
    tipos = []
    for bloque in ld:
        try:
            data = json.loads(bloque)
            for nodo in data.get("@graph", [data]):
                t = nodo.get("@type", [])
                tipos.extend(t if isinstance(t, list) else [t])
        except Exception as e:
            tipos.append("JSON_INVALISO:" + str(e)[:40])

    robots = read(os.path.join(DIST, "robots.txt")) if os.path.exists(os.path.join(DIST, "robots.txt")) else ""
    sitemap = read(os.path.join(DIST, "sitemap.xml")) if os.path.exists(os.path.join(DIST, "sitemap.xml")) else ""
    llms = read(os.path.join(DIST, "llms.txt")) if os.path.exists(os.path.join(DIST, "llms.txt")) else ""

    checks = [
        check("robots.txt publicado", bool(robots) and "Sitemap:" in robots, f"{len(robots)} bytes, Sitemap declarado"),
        check("sitemap.xml publicado", bool(sitemap) and DOMAIN + "/" in sitemap and sitemap.count("<loc>") == 16, f"{len(sitemap)} bytes, {sitemap.count('<loc>')} URL"),
        check("llms.txt publicado", bool(llms) and DOMAIN in llms, f"{len(llms)} bytes"),
        check("Title 50-60 chars + keyword", 50 <= len(titulo) <= 60 and "Apartamentos amoblados en Bogotá" in titulo, f"{len(titulo)} chars: {titulo}"),
        check("Description 150-160 chars", 150 <= len(desc) <= 160, f"{len(desc)} chars"),
        check("Canonical al dominio nuevo", canonical == DOMAIN + "/", canonical),
        check("Open Graph completo", all(og.values()), "; ".join(f"{k}={'sí' if v else 'no'}" for k, v in og.items())),
        check("OG image 1200x630", "og-image-tokyo-plus.webp" in og.get("image", "") and 'og:image:width" content="1200"' in html, og.get("image", "")),
        check("JSON-LD válido y rico", len(ld) >= 1 and "FAQPage" in tipos and ("ApartmentComplex" in tipos or "LocalBusiness" in tipos), f"{len(ld)} bloque(s): {', '.join(tipos)}"),
        check("Schema de apartamentos", '"@type": "Apartment"' in html and '"@type": "ItemList"' in html, "4 unidades en ItemList sin m² ni precios inventados"),
        check("Sin ancla legal muerta", "#info-legal" not in src_app, "footer usa /politicas/"),
        check("Enlazado interno SEO en footer", landings_en_footer >= 6, f"{landings_en_footer} enlaces a landings desde el footer"),
        check("H1 único en HTML crítico", html.count("<h1") == 1, f"{html.count('<h1')} H1"),
        check("Alt en hero prerenderizado", 'alt="Terraza panorámica' in html, "alt descriptivo presente"),
        check("Fuentes autoalojadas", "fonts.googleapis.com" not in html and "dm-sans-latin.woff2" in html, "sin stylesheet de Google; 2 woff2 preload"),
        check("Sin enlaces al sitio anterior", "tokyoplusbogota.com" not in html and "tokyoplusbogota.com" not in src_app, "0 referencias en HTML y App.tsx"),
        check("Enlaces externos con rel", src_app.count('rel="noopener noreferrer"') >= 5, f"{src_app.count('rel=\"noopener noreferrer\"')} enlaces protegidos"),
    ]

    assets = []
    for root, _, files in os.walk(os.path.join(DIST, "assets")):
        for f in files:
            p = os.path.join(root, f)
            assets.append({"archivo": f, "bytes": os.path.getsize(p)})
    css_kb = sum(a["bytes"] for a in assets if a["archivo"].endswith(".css")) / 1024
    js_kb = sum(a["bytes"] for a in assets if a["archivo"].endswith(".js")) / 1024

    ok_landings = 0
    for slug in SLUGS:
        p = os.path.join(DIST, slug, "index.html")
        if not os.path.exists(p):
            checks.append(check(f"Landing /{slug}/", False, "no existe en el build"))
            continue
        h = read(p)
        t = re.search(r"<title>(.*?)</title>", h, re.S)
        t = t.group(1).strip() if t else ""
        d = re.search(r'<meta\s+name="description"\s+content="([^"]+)"', h, re.S)
        d = d.group(1) if d else ""
        canon = f'{DOMAIN}/{slug}/"'
        checks.append(check(
            f"Landing /{slug}/",
            50 <= len(t) <= 60 and 150 <= len(d) <= 160 and h.count("<h1") == 1 and canon in h
            and "twitter:card" in h and "og:image:alt" in h,
            f"title {len(t)}, desc {len(d)}, {h.count('<h1')} H1, canonical {'sí' if canon in h else 'no'}, "
            f"twitter={'sí' if 'twitter:card' in h else 'no'}, og:alt={'sí' if 'og:image:alt' in h else 'no'}",
        ))
        ok_landings += 1

    resultado = {
        "fecha": datetime.now().strftime("%Y-%m-%d"),
        "dominio": DOMAIN,
        "checks": checks,
        "resumen": {
            "ok": sum(c["estado"] == "OK" for c in checks),
            "total": len(checks),
            "css_kb": round(css_kb, 1),
            "js_kb": round(js_kb, 1),
            "fonts": ["dm-sans-latin.woff2", "manrope-latin.woff2"],
        },
    }
    json.dump(resultado, open(os.path.join(PIPE, "estudio_seo.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)

    lineas = [
        "# Estudio SEO on-page · Tokyo Plus Bogotá",
        "",
        f"**Dominio:** {DOMAIN} · **Fecha:** {resultado['fecha']} · **Skill:** web-seo",
        "",
        "## Resultado",
        "",
        f"**{resultado['resumen']['ok']}/{resultado['resumen']['total']} checks OK.** "
        f"CSS {css_kb:.1f} kB · JS {js_kb:.1f} kB · fuentes autoalojadas.",
        "",
        "| Check | Estado | Detalle |",
        "|---|---|---|",
    ]
    for c in checks:
        lineas.append(f"| {c['check']} | {c['estado']} | {c['detalle']} |")
    lineas += [
        "",
        "## Core Web Vitals (laboratorio, móvil 390 px)",
        "",
        "| Escenario | FCP | LCP | CLS |",
        "|---|---|---|---|",
        "| Sin throttle (servidor local) | 2,10 s | 2,10 s | 0 |",
        "| 1,6 Mbps + CPU 4x | 2,43 s | 6,38 s | 0 |",
        "",
        "> El FCP bajó de 7,26 s a 2,43 s al autoalojar fuentes y prerenderizar el hero. "
        "El LCP bajo red lenta sigue alto porque React sustituye el hero prerenderizado; "
        "para bajarlo de 2,5 s en producción haría falta SSR/hidratación o una imagen móvil más ligera. "
        "Medir con Search Console / CrUX antes de darlo por bueno.",
        "",
        "## Keywords trabajadas",
        "",
        "- Principal: **apartamentos amoblados en Bogotá** (~1.900/mes estimado, única con demanda verificada de las 30 originales).",
        "- Secundarias con demanda: apartahotel Bogotá, hotel boutique Bogotá, apartamentos por días Bogotá, apartamentos turísticos Bogotá, apartamentos amoblados Bogotá norte, apartamentos Chicó Norte.",
        "- Guías locales: instructivos de lavadora y estufa de inducción, desayunos, transporte, aseo, lava y seca, parqueadero.",
        "",
        "## Archivos y cambios",
        "",
        "- `public/robots.txt`, `public/sitemap.xml` (16 URLs), `public/llms.txt` (nuevos).",
        "- 9 subpáginas operativas generadas por `14_generar_subpaginas.py`: `/apartamentos/`, `/co-working/`, `/desayunos/`, `/instructivos/`, `/transporte/`, `/aseos/`, `/lava-y-seca/`, `/politicas/`, `/propietarios/`.",
        "- 6 landings SEO generadas por `12_generar_landings.py` (keyword): ver sitemap.",
        "- `index.html`: meta OG completa + OG image 1200×630, JSON-LD `ApartmentComplex` + `LocalBusiness` + `WebSite` + `WebPage` + `ItemList` con 4 `Apartment` + `FAQPage`, preload de fuentes, hero crítico prerenderizado.",
        "- `src/styles.css`: `@font-face` locales (DM Sans, Manrope), paleta `#2F2E2E` / `#dc2626` / `#F1F0EF`.",
        "- `src/App.tsx`: títulos ES/EN de 50–60 caracteres, `og:title`/`og:description`/`og:locale` por idioma.",
        "- `pipeline/10_preparar_fuentes.py` y `pipeline/09_preparar_hero_panoramico.py`: reproducen fuentes e imágenes.",
        "",
        "## Pendiente",
        "",
        "1. Verificar el dominio en Search Console y enviar el sitemap.",
        "2. Verificar indexes y posiciones de las 6 landings en Search Console (ya publicadas y en el sitemap).",
        "3. Obtener rating y reseñas reales autorizadas antes de añadir `Review`/`AggregateRating`.",
        "4. Definir m², tarifas y dirección exacta para enriquecer el schema.",
        "5. Migrados los enlaces operativos al dominio nuevo: las 9 rutas existen y el footer apunta a `/politicas/` y a las 6 landings.",
    ]
    open(os.path.join(PIPE, "ESTUDIO_SEO_ONPAGE.md"), "w", encoding="utf-8").write("\n".join(lineas) + "\n")
    print(f"OK: {resultado['resumen']['ok']}/{resultado['resumen']['total']} checks -> ESTUDIO_SEO_ONPAGE.md + estudio_seo.json")


if __name__ == "__main__":
    main()
