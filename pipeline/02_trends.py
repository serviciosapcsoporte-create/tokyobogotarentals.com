"""APC-008 · Google Trends (Colombia) — interés relativo por keyword.

Método: cada petición lleva la keyword ANCLA + 4 keywords del cliente (máx. 5
términos por consulta en Trends). Todas las series comparten escala, así que
cada keyword se expresa como índice relativo al ancla (ancla = 100).

Trends limita a ~1 petición por minuto por IP: se espacian las consultas y se
reintenta con espera larga si responde 429.

Salida: trends_results.json { "values": {kw: indice}, "anchor": ... }
"""
import json
import os
import time

import requests

BASE = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008\pipeline"
ANCHOR = "apartamentos amoblados bogota"
GEO = "CO"
TIMEFRAME = "today 12-m"
DELAY = 75  # segundos entre peticiones (evita 429)

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "es-CO,es;q=0.9,en;q=0.8",
}


def new_session():
    s = requests.Session()
    s.headers.update(HEADERS)
    try:
        s.get("https://trends.google.com/?geo=CO", timeout=30)
    except Exception:
        pass
    return s


def fetch_means(s, terms):
    req = {
        "comparisonItem": [{"keyword": t, "geo": GEO, "time": TIMEFRAME} for t in terms],
        "category": 0,
        "property": "",
    }
    r = s.get(
        "https://trends.google.com/trends/api/explore",
        params={"hl": "es", "tz": "300", "req": json.dumps(req)},
        timeout=40,
    )
    if r.status_code == 429:
        raise RuntimeError("429")
    if r.status_code != 200:
        raise RuntimeError(f"explore HTTP {r.status_code}")
    w = json.loads(r.text.lstrip(")]}'"))
    ml = [x for x in w["widgets"] if x["id"] == "TIMESERIES"][0]

    r2 = s.get(
        "https://trends.google.com/trends/api/widgetdata/multiline",
        params={"hl": "es", "tz": "300", "req": json.dumps(ml["request"]), "token": ml["token"]},
        timeout=40,
    )
    if r2.status_code != 200:
        raise RuntimeError(f"multiline HTTP {r2.status_code}")
    data = json.loads(r2.text.lstrip(")]}'"))

    sums = [0.0] * len(terms)
    n = 0
    for point in data["default"]["timelineData"]:
        vals = point.get("value") or [0] * len(terms)
        for i in range(len(terms)):
            sums[i] += vals[i] if i < len(vals) else 0
        n += 1
    if n == 0:
        return {t: 0.0 for t in terms}
    return {t: sums[i] / n for i, t in enumerate(terms)}


def main():
    kws = json.load(open(os.path.join(BASE, "keywords_input.json"), encoding="utf-8"))["keywords"]
    groups = [kws[i:i + 4] for i in range(0, len(kws), 4)]
    out_path = os.path.join(BASE, "trends_results.json")
    state = json.load(open(out_path, encoding="utf-8")) if os.path.exists(out_path) else {"values": {}}
    values = state.get("values", {})

    s = new_session()
    for gi, group in enumerate(groups, 1):
        pending = [k for k in group if k not in values]
        if not pending:
            print(f"grupo {gi}: ya completo")
            continue
        terms = [ANCHOR] + pending
        data = None
        for attempt in range(5):
            try:
                data = fetch_means(s, terms)
                break
            except Exception as e:
                print(f"  grupo {gi} intento {attempt + 1}: {e}")
                time.sleep(120 if str(e) == "429" else 45)
                s = new_session()
        if data is None:
            print(f"  grupo {gi} SIN DATOS (se reintentará en otra corrida)")
            continue

        a = data.get(ANCHOR, 0)
        for t in pending:
            values[t] = round(data.get(t, 0) / a * 100, 1) if a > 0 else 0.0
        values[ANCHOR] = 100.0
        print(f"grupo {gi}: ancla={a:.1f} -> " + ", ".join(f"{t[:34]}={values[t]}" for t in pending))
        json.dump({"anchor": ANCHOR, "geo": GEO, "timeframe": TIMEFRAME, "values": values},
                  open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        time.sleep(DELAY)

    json.dump({"anchor": ANCHOR, "geo": GEO, "timeframe": TIMEFRAME, "values": values},
              open(out_path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print(f"\nOK -> {out_path} ({len(values)} términos)")


if __name__ == "__main__":
    main()
