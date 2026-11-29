"""APC-008 · Auditoría técnica mínima del sitio del cliente.

Comprueba: versión ES/EN, idioma del HTML, title/meta, hreflang, sitemaps,
nº de URLs, presencia de páginas de alojamiento, schema, velocidad básica.
Salida: site_audit.json + resumen por consola.
"""
import json
import os
import re
import time

import requests

BASE = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008\pipeline"
SITE = "https://www.tokyoplusbogota.com"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "es-CO,es;q=0.9,en;q=0.8",
}

audit = {}


def get(url, allow_redirects=True):
    t0 = time.time()
    r = requests.get(url, headers=HEADERS, timeout=40, allow_redirects=allow_redirects)
    return r, round((time.time() - t0) * 1000)


def page_info(url):
    try:
        r, ms = get(url)
    except Exception as e:
        return {"url": url, "error": str(e)[:150]}
    t = r.text
    info = {
        "url": url,
        "status": r.status_code,
        "final_url": r.url,
        "ms": ms,
        "bytes": len(t),
        "lang": (re.search(r"<html[^>]*\blang=\"([^\"]*)\"", t, re.I) or [None, None])[1],
        "title": (re.search(r"<title[^>]*>(.*?)</title>", t, re.S | re.I) or [None, None])[1],
        "h1": re.findall(r"<h1[^>]*>(.*?)</h1>", t, re.S | re.I)[:3],
        "hreflang": re.findall(r'hreflang="([^"]+)"', t)[:12],
        "canonical": (re.search(r'<link rel="canonical" href="([^"]+)"', t) or [None, None])[1],
        "schema_types": sorted(set(re.findall(r'"@type"\s*:\s*"([^"]+)"', t)))[:12],
    }
    desc = re.search(r'<meta name="description" content="([^"]*)"', t)
    info["description"] = desc.group(1)[:200] if desc else None
    info["h1"] = [re.sub(r"<[^>]+>", "", h).strip()[:90] for h in info["h1"]]
    return info


# 1. Home y variantes de idioma
for u in [SITE + "/", SITE + "/en", SITE + "/es", SITE + "/en/properties"]:
    audit[u] = page_info(u)

# 2. Sitemaps
sitemaps = {}
for u in [SITE + "/sitemap.xml", SITE + "/en_en-sitemap.xml", SITE + "/pages-sitemap.xml"]:
    try:
        r, ms = get(u)
        locs = re.findall(r"<loc>(.*?)</loc>", r.text)
        sitemaps[u] = {"status": r.status_code, "urls": len(locs), "sample": locs[:5]}
    except Exception as e:
        sitemaps[u] = {"error": str(e)[:120]}
audit["sitemaps"] = sitemaps

# 3. robots
try:
    r, _ = get(SITE + "/robots.txt")
    audit["robots"] = r.text[:400]
except Exception as e:
    audit["robots"] = str(e)[:120]

out = os.path.join(BASE, "site_audit.json")
json.dump(audit, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)

print("=== PÁGINAS ===")
for u, i in audit.items():
    if not isinstance(i, dict) or "status" not in i:
        continue
    print(f"\n{u}\n  status={i['status']} final={i['final_url']} lang={i['lang']} ms={i['ms']} bytes={i['bytes']}")
    print(f"  title: {i['title']}")
    print(f"  h1: {i['h1']}")
    print(f"  hreflang: {i['hreflang']}")
    print(f"  schema: {i['schema_types']}")

print("\n=== SITEMAPS ===")
for u, i in sitemaps.items():
    print(u, i.get("status"), "urls=", i.get("urls"), i.get("error", ""))
print(f"\nOK -> {out}")
