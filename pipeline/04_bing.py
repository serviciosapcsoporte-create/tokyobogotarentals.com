"""APC-008 · Cruce con Bing (Colombia) para validar competidores por keyword.

Bing es estable y accesible por HTTP; sirve como segunda fuente independiente
del consenso de Google. Salida: bing_results.json
"""
import json
import os
import re
import time

import requests
from bs4 import BeautifulSoup

BASE = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008\pipeline"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "es-CO,es;q=0.9,en;q=0.8",
}
DOM_RE = re.compile(r"^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9-]+)*\.[a-z]{2,10}$", re.I)
SKIP = ("bing.com", "microsoft.com", "msn.com", "go.microsoft")

s = requests.Session()
s.headers.update(HEADERS)

kws = json.load(open(os.path.join(BASE, "keywords_input.json"), encoding="utf-8"))["keywords"]
out = {}

for i, kw in enumerate(kws, 1):
    doms = []
    try:
        r = s.get(
            "https://www.bing.com/search",
            params={"q": kw, "cc": "CO", "setlang": "es", "count": "10", "mkt": "es-CO"},
            timeout=30,
        )
        soup = BeautifulSoup(r.text, "lxml")
        for li in soup.select("li.b_algo"):
            a = li.select_one("h2 a") or li.select_one("a")
            cite = li.select_one("cite")
            dom = ""
            if cite:
                txt = cite.get_text(" ", strip=True)
                m = re.match(r"^(?:https?://)?([^/\s]+)", txt)
                if m:
                    dom = m.group(1).lower().replace("www.", "")
            if not dom and a and a.get("href", "").startswith("http"):
                dom = re.sub(r"^www\.", "", a["href"].split("/")[2]).lower()
            if not dom or not DOM_RE.match(dom) or any(s in dom for s in SKIP):
                continue
            if dom in doms:
                continue
            doms.append(dom)
            if len(doms) >= 10:
                break
    except Exception as e:
        print(f"[{i}] {kw} ERROR {e}")
    out[kw] = doms
    print(f"[{i}/{len(kws)}] {kw} -> {' | '.join(doms[:3]) if doms else 'sin datos'}")
    time.sleep(1.6)

json.dump(out, open(os.path.join(BASE, "bing_results.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=2)
print("\nOK -> bing_results.json")
