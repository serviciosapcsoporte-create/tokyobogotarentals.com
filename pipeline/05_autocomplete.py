"""APC-008 · Google Autocomplete (es/CO) como señal de demanda real.

1) Para cada keyword del cliente: ¿aparece en las sugerencias de Google?
2) Para semillas del negocio: recoge sugerencias reales (keywords que la gente
   escribe) que el cliente NO está trabajando.

Salida: autocomplete.json
"""
import json
import os
import time

import requests

BASE = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008\pipeline"
H = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0 Safari/537.36"}


def suggest(q, gl="co", hl="es"):
    try:
        r = requests.get(
            "https://suggestqueries.google.com/complete/search",
            params={"client": "firefox", "hl": hl, "gl": gl, "q": q},
            headers=H,
            timeout=20,
        )
        data = json.loads(r.text)
        return data[1] if len(data) > 1 else []
    except Exception as e:
        print("  suggest fail", q, e)
        return []


kws = json.load(open(os.path.join(BASE, "keywords_input.json"), encoding="utf-8"))["keywords"]

# --- 1. ¿la keyword existe como sugerencia? se consulta el prefijo completo ---
present = {}
for i, kw in enumerate(kws, 1):
    sug = suggest(kw)
    exact = any(s.strip().lower() == kw.strip().lower() for s in sug)
    present[kw] = {"en_autocomplete": exact, "sugerencias": sug[:8]}
    print(f"[{i}/{len(kws)}] {kw} -> autocomplete={exact} ({len(sug)} sug.)")
    time.sleep(0.5)

# --- 2. semillas para descubrir keywords con demanda real ---
seeds = [
    "apartamentos amoblados bogota",
    "apartamentos por dias bogota",
    "apartamentos turisticos bogota",
    "apartamento amoblado norte bogota",
    "apartahotel bogota",
    "hotel boutique bogota",
    "alquiler apartamento bogota por",
    "apartamentos chic",
    "apartamentos cerca",
    "alojamiento bogota",
    "apartamentos bogota por meses",
    "apartamentos amoblados calle",
]
found = {}
for s in seeds:
    sug = suggest(s)
    for x in sug:
        found.setdefault(x.strip(), 0)
        found[x.strip()] += 1
    print(f"semilla: {s} -> {len(sug)}")
    time.sleep(0.6)

out = {"keywords_cliente": present, "descubiertas": found}
json.dump(out, open(os.path.join(BASE, "autocomplete.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=2)
print(f"\nOK -> autocomplete.json ({len(present)} cliente, {len(found)} descubiertas)")
