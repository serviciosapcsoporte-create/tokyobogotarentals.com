"""APC-008 · Prueba de demanda real vía autocompletado (prefijo).

Google siempre devuelve la consulta exacta como primera sugerencia, así que
preguntar por la keyword completa no prueba nada. Aquí se consulta el PREFIJO
(keyword sin la última palabra) y se comprueba si Google completa con la
keyword: eso sí indica que la gente la escribe.

Salida: demanda.json
"""
import json
import os
import re
import time
import unicodedata

import requests

BASE = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008\pipeline"
H = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0 Safari/537.36"}


def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    return re.sub(r"\s+", " ", "".join(c for c in s if unicodedata.category(c) != "Mn")).strip()


def suggest(q):
    try:
        r = requests.get(
            "https://suggestqueries.google.com/complete/search",
            params={"client": "firefox", "hl": "es", "gl": "co", "q": q},
            headers=H,
            timeout=20,
        )
        return json.loads(r.text)[1]
    except Exception:
        return []


kws = json.load(open(os.path.join(BASE, "keywords_input.json"), encoding="utf-8"))["keywords"]
out = {}

for i, kw in enumerate(kws, 1):
    words = kw.split()
    # prefijo: quitar 1 palabra; si la keyword es muy corta, usar 60% del texto
    cut = max(2, len(words) - 1)
    prefix = " ".join(words[:cut])
    sug = suggest(prefix)
    target = norm(kw)
    hit = any(norm(s).startswith(target[: max(12, len(target) - 2)]) for s in sug)
    out[kw] = {"prefijo": prefix, "demanda": hit, "sugerencias": sug[:10]}
    print(f"[{i}/{len(kws)}] {kw} | prefijo='{prefix}' -> demanda={hit}")
    time.sleep(0.5)

json.dump(out, open(os.path.join(BASE, "demanda.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=2)
print(f"\nOK -> demanda.json | con demanda: {sum(1 for v in out.values() if v['demanda'])}/{len(out)}")
