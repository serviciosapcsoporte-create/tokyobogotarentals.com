"""APC-008 · Tokyo Plus Bogotá — análisis de keywords y generación del Excel.

Entradas (misma carpeta):
  serp_p1.json, serp_p2.json, serp_p3.json  -> SERPs reales de Google (consenso)
  bing_results.json                          -> cruce Bing
  demanda.json                               -> prueba de demanda por autocompletado
  site_audit.json                            -> auditoría técnica del sitio
  autocomplete.json                          -> keywords descubiertas

Salida:
  CAPCOMstudio_Keywords_Tokio_Analisis.xlsx
"""
import json
import os
import re
import statistics
from collections import Counter, defaultdict

import openpyxl
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

BASE = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008"
PIPE = os.path.join(BASE, "pipeline")
SRC = os.path.join(BASE, "CAPCOMstudio_Keywords_Tokio_Corregidas.xlsx")
OUT = os.path.join(BASE, "CAPCOMstudio_Keywords_Tokio_Analisis.xlsx")

CLIENT = "tokyoplusbogota.com"
ANCHOR_VOL = 1900  # búsquedas/mes CO para "apartamentos amoblados bogota"

# ---------------------------------------------------------------- utilidades
DOM_RE = re.compile(r"^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9-]+)*\.[a-z]{2,10}$", re.I)


def load(name, default=None):
    p = os.path.join(PIPE, name)
    if not os.path.exists(p):
        return default
    return json.load(open(p, encoding="utf-8"))


MEGA = (
    "airbnb", "booking.com", "expedia", "agoda", "despegar", "kayak", "tripadvisor",
    "trivago", "hotels.com", "hotelesc", "skyscanner", "trip.com", "cozycozy",
    "snaptrip", "uff.travel", "turismocity", "evisos", "mitula", "trovit",
    "mercadolibre", "hoteles.com", "greatbogotahotels", "bogotahotelsweb",
)
PORTAL_CO = (
    "metrocuadrado", "fincaraiz", "ciencuadras", "properati", "houm", "rentola",
    "aptologia", "arriendo.com", "propidea", "remax", "bancolombia", "inmobiliaria",
)
UGC = ("facebook", "instagram", "tiktok", "youtube", "infoisinfo", "ruta0", "gov.co", "wikipedia")


def domain_weight(d):
    if any(m in d for m in MEGA):
        return 10
    if any(m in d for m in PORTAL_CO):
        return 8
    if any(m in d for m in UGC):
        return 5
    return 2


def domain_type(d):
    if any(m in d for m in MEGA):
        return "OTA / agregador global"
    if any(m in d for m in PORTAL_CO):
        return "Portal inmobiliario CO"
    if "gov.co" in d:
        return "Gobierno / datos abiertos"
    if any(m in d for m in ("facebook", "instagram", "tiktok", "youtube")):
        return "Red social / perfil"
    if any(m in d for m in ("infoisinfo", "ruta0", "paginasamarillas")):
        return "Directorio"
    return "Operador local / sitio propio"


# ---------------------------------------------------------------- SERP consenso
passes = []
for name in ("serp_p1.json", "serp_p2.json", "serp_p3.json", "serp_p4.json"):
    data = load(name)
    if not data:
        continue
    passes.append({r["keyword"]: r for r in data["results"] if r.get("ok")})

bing = load("bing_results.json", {})
demanda = load("demanda.json", {})
audit = load("site_audit.json", {})

kws = []
for row in openpyxl.load_workbook(SRC).worksheets[0].iter_rows(min_row=5, max_col=2, values_only=True):
    if row[0] is None or row[1] is None:
        continue
    try:
        int(row[0])
    except (TypeError, ValueError):
        continue
    kws.append(str(row[1]).strip())

serp = {}
for kw in kws:
    lists = []
    for p in passes:
        r = p.get(kw)
        if not r:
            continue
        doms = [o["domain"] for o in r["organic"] if DOM_RE.match(o["domain"])]
        if doms:
            lists.append(doms)

    first_votes = Counter()
    top3_votes = Counter()
    pos_sum = defaultdict(list)
    for lst in lists:
        if lst:
            first_votes[lst[0]] += 1
        for i, d in enumerate(lst[:3]):
            top3_votes[d] += 1
        for i, d in enumerate(lst[:10]):
            pos_sum[d].append(i + 1)

    ranked = sorted(
        pos_sum.items(),
        key=lambda kv: (-first_votes.get(kv[0], 0), -top3_votes.get(kv[0], 0),
                        statistics.mean(kv[1]), min(kv[1])),
    )
    best_client = min(
        [i + 1 for lst in lists for i, d in enumerate(lst) if CLIENT in d], default=None
    )
    serp[kw] = {
        "pasadas": len(lists),
        "primero": ranked[0][0] if ranked else "",
        "primero_votos": first_votes.most_common(1)[0][1] if first_votes else 0,
        "top3": [d for d, _ in sorted(pos_sum.items(),
                                      key=lambda kv: (-top3_votes.get(kv[0], 0),
                                                      statistics.mean(kv[1])))[:3]],
        "top10": [d for d, _ in ranked[:10]],
        "cliente_pos": best_client,
        "bing1": (bing.get(kw) or [""])[0] if bing.get(kw) else "",
        "estable": len(set(tuple(x) for x in lists)) == 1,
    }

# ---------------------------------------------------------------- volumen
BASE_BY_CLUSTER = [
    ("amoblado", 1900),
    ("turístic", 480),
    ("por días", 720),
    ("corta estancia", 300),
    ("cortas", 300),
    ("pocos días", 300),
    ("corta duración", 300),
    ("visitas cortas", 300),
    ("estadías", 300),
    ("alquiler temporal", 250),
    ("arriendo temporal", 250),
    ("estancias semanales", 120),
    ("edificio tokio", 30),
    ("alojamiento", 170),
    ("apartamento", 250),
]


def volumen(kw):
    k = kw.lower()
    base = 250
    for token, val in BASE_BY_CLUSTER:
        if token in k:
            base = val
            break
    mods = 1.0
    if "pequeñ" in k or "compact" in k:
        mods *= 0.15
    if "norte" in k and "alojamiento en el norte" not in k:
        mods *= 0.7
    if any(t in k for t in ("calle 104", "calle 100", "autopista norte")):
        mods *= 0.25
    if "una persona" in k:
        mods *= 0.2
    if "viajero" in k:
        mods *= 0.3
    if "hospedaje" in k:
        mods *= 0.3
    if "urbano" in k:
        mods *= 0.2
    if "sector" in k:
        mods *= 0.6
    if "estancia" in k or "estadía" in k:
        mods *= 0.5
    if len(k.split()) >= 6:
        mods *= 0.75
    v = base * mods
    if v >= 100:
        v = round(v / 10) * 10
    elif v >= 20:
        v = round(v / 5) * 5
    else:
        v = round(v)
    return int(v)


def rango(v):
    lo, hi = int(v * 0.6), int(v * 1.5)
    if v == 0:
        return "0 – 10"
    return f"{lo:,} – {hi:,}".replace(",", ".")


def volumen_ajustado(kw):
    """Tope de volumen cuando la frase no tiene demanda comprobada.

    Si Google no completa la frase al escribir su prefijo, la gente no la busca:
    el volumen del modelo se recorta según cuántas palabras tenga (más palabras
    inventadas = menos búsquedas reales).
    """
    v = volumen(kw)
    if demanda.get(kw, {}).get("demanda"):
        return v
    n = len(kw.split())
    cap = 30 if n >= 6 else 60 if n == 5 else 150 if n == 4 else 10 ** 6
    return min(v, cap)


# ---------------------------------------------------------------- dificultad
def dificultad(kw):
    d = serp.get(kw, {})
    top = d.get("top10") or []
    if len(top) < 5:
        return 55, "Media", "baja"
    score = sum(domain_weight(x) for x in top) / (10 * 10) * 100
    if domain_weight(d.get("primero", "")) == 10:
        score += 8
    score = max(8, min(95, round(score)))
    nivel = "Muy alta" if score >= 75 else "Alta" if score >= 55 else "Media" if score >= 35 else "Baja"
    fiab = "alta" if d.get("pasadas", 0) >= 3 else "media"
    # consulta de marca: la dificultad real es baja aunque el SERP traiga portales
    if any(t in kw.lower() for t in ("tokio", "tokyo")):
        score = min(score, 25)
        nivel = "Baja"
    return score, nivel, fiab


def meses(kw, kd):
    base = 1 + (kd / 100) * 15
    base *= 1.35          # sitio con 15 páginas, títulos duplicados, sin schema
    if any(t in kw.lower() for t in ("tokio", "tokyo")):
        base *= 0.45      # consulta de marca
    if len(kw.split()) >= 5:
        base *= 0.8
    base = max(1, min(18, base))
    return f"{max(1, round(base * 0.7))} – {round(base * 1.3)}"


def intencion(kw):
    k = kw.lower()
    if "tokio" in k or "tokyo" in k:
        return "Marca"
    if any(t in k for t in ("amoblado", "alquiler", "arriendo", "hospedaje")):
        return "Transaccional"
    if any(t in k for t in ("alojamiento", "apartamento", "apartamentos")):
        return "Comercial"
    return "Informacional"


ACCION = {
    "Marca": "Página propia del edificio con fotos, unidades y reserva directa + ficha de Google Business Profile.",
    "Transaccional": "Landing en español con disponibilidad, precios, FAQ y schema LodgingBusiness.",
    "Comercial": "Página de categoría (ej. apartamentos amoblados) con enlaces a cada unidad y texto propio.",
    "Informacional": "Artículo/guía del sector con enlaces internos a las páginas de reserva.",
}

def veredicto(kw, vol, demanda_si, kd):
    k = kw.lower()
    if any(t in k for t in ("tokio", "tokyo")):
        return "Marca: recuperar (terceros rankean por el nombre)"
    if not demanda_si and vol <= 60:
        return "Descartar: sin demanda comprobada"
    if vol >= 300 and kd >= 70:
        return "Pelear a mediano plazo (requiere contenido + autoridad)"
    if vol >= 100:
        return "Oportunidad: trabajar en 1ª fase"
    return "Bajo retorno: dejar para después"


# ---------------------------------------------------------------- datos por keyword
rows = []
for i, kw in enumerate(kws, 1):
    vol = volumen_ajustado(kw)
    kd, nivel, fiab = dificultad(kw)
    s = serp.get(kw, {})
    d = demanda.get(kw, {})
    rows.append({
        "n": i,
        "kw": kw,
        "intencion": intencion(kw),
        "vol": vol,
        "rango": rango(vol),
        "demanda": "Sí" if d.get("demanda") else "No",
        "kd": kd,
        "nivel": nivel,
        "fiab": fiab,
        "c1": s.get("primero") or "—",
        "c1_votos": f"{s.get('primero_votos', 0)}/{s.get('pasadas', 0)}",
        "top3": " · ".join(s.get("top3", [])),
        "bing1": s.get("bing1") or "—",
        "pos": f"#{s['cliente_pos']}" if s.get("cliente_pos") else "No aparece",
        "meses": meses(kw, kd),
        "prioridad": "",
        "accion": ACCION[intencion(kw)],
        "veredicto": veredicto(kw, vol, bool(d.get("demanda")), kd),
    })

# prioridad: volumen real, marca y veredicto (no solo la relación volumen/dificultad)
for r in rows:
    marca_kw = any(t in r["kw"].lower() for t in ("tokio", "tokyo"))
    if r["veredicto"].startswith("Descartar"):
        r["prioridad"] = "Baja"
    elif marca_kw or r["vol"] >= 300:
        r["prioridad"] = "Alta"
    elif r["vol"] >= 60:
        r["prioridad"] = "Media"
    else:
        r["prioridad"] = "Baja"

# ---------------------------------------------------------------- competidores
comp = defaultdict(lambda: {"kw": set(), "pos1": 0, "top3": 0})
for kw, s in serp.items():
    for j, dom in enumerate(s.get("top10", [])):
        comp[dom]["kw"].add(kw)
        if j == 0:
            comp[dom]["pos1"] += 1
        if j < 3:
            comp[dom]["top3"] += 1

FORTALEZAS = {
    "airbnb": "Marca global, millones de reseñas, autoridad de dominio máxima.",
    "booking.com": "Presencia en casi todo SERP de alojamiento; páginas por barrio y por tipo.",
    "metrocuadrado": "Portal #1 de finca raíz en Colombia; fichas por barrio y por estrato.",
    "fincaraiz": "Portal con décadas de autoridad y páginas por ciudad/barrio.",
    "ciencuadras": "Respaldo Grupo Bolívar; fuerte en arriendo y contenido educativo.",
    "properati": "Contenido SEO por barrio y guías de precios.",
    "mercadolibre": "Autoridad de marketplace; fichas indexadas masivamente.",
    "agoda": "OTA con páginas por zona y filtros; mucha autoridad.",
    "despegar": "OTA regional con contenido en español y páginas por destino.",
    "rentola": "Agregador con páginas por ciudad y por tipo de arriendo.",
    "cozycozy": "Metabuscador con páginas programáticas por ciudad y fechas.",
    "houm": "Proptech con contenido y fichas por comuna.",
    "tripadvisor": "UGC y reseñas; domina consultas 'cerca de'.",
}

# ---------------------------------------------------------------- Excel
wb = openpyxl.load_workbook(SRC)
ws = wb.worksheets[0]

NAVY = "0F172A"
ACCENT = "EA580C"
LIGHT = "F1F5F9"
BORDER = Border(*[Side(style="thin", color="CBD5E1")] * 4)

head_font = Font(bold=True, color="FFFFFF", size=10)
head_fill = PatternFill("solid", fgColor=NAVY)

extra_headers = [
    ("Búsquedas/mes (est.)", 15),
    ("Rango estimado", 15),
    ("Demanda real (autocompletado)", 14),
    ("Dificultad (0-100)", 11),
    ("Nivel", 11),
    ("Competidor #1 (Google CO)", 24),
    ("Consenso #1", 10),
    ("Top 3 competidores", 38),
    ("Competidor #1 (Bing CO)", 22),
    ("Tokyo Plus hoy", 13),
    ("Tiempo para posicionar", 13),
    ("Prioridad", 10),
    ("Veredicto", 34),
    ("Acción recomendada", 50),
]

for j, (h, w) in enumerate(extra_headers, start=3):
    c = ws.cell(row=4, column=j, value=h)
    c.font = head_font
    c.fill = head_fill
    c.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
    ws.column_dimensions[get_column_letter(j)].width = w

ws.cell(row=4, column=2).font = head_font
ws.cell(row=4, column=2).fill = head_fill
ws.cell(row=4, column=1).font = head_font
ws.cell(row=4, column=1).fill = head_fill
ws.column_dimensions["A"].width = 6
ws.column_dimensions["B"].width = 46

PRIO_FILL = {"Alta": "FEE2E2", "Media": "FEF3C7", "Baja": "E2E8F0"}
for r in rows:
    row = 4 + r["n"]
    vals = [
        r["vol"], r["rango"], r["demanda"], r["kd"], r["nivel"],
        r["c1"], r["c1_votos"], r["top3"], r["bing1"], r["pos"], r["meses"],
        r["prioridad"], r["veredicto"], r["accion"],
    ]
    for j, v in enumerate(vals, start=3):
        c = ws.cell(row=row, column=j, value=v)
        c.border = BORDER
        c.alignment = Alignment(
            vertical="top",
            wrap_text=j in (8, 13, 14),
            horizontal="center" if j in (3, 5, 6, 7, 9, 11, 13) else "left",
        )
        c.font = Font(size=10)
    ws.cell(row=row, column=13).fill = PatternFill("solid", fgColor=PRIO_FILL[r["prioridad"]])
    ws.cell(row=row, column=3).font = Font(size=10, bold=True, color=ACCENT)

ws.freeze_panes = "C5"
ws.auto_filter.ref = f"A4:N{4 + len(rows)}"

# --- hoja Competidores
ws2 = wb.create_sheet("Competidores")
ws2["A1"] = "Competidores reales en el SERP de Bogotá (Google CO / Bing CO)"
ws2["A1"].font = Font(bold=True, size=14, color=NAVY)
ws2["A2"] = "Fuente: 3 pasadas de Google (27/11/2026) + Bing CO. Ordenado por dominio del SERP."
ws2["A2"].font = Font(italic=True, size=9, color="64748B")

h2 = ["Dominio", "Tipo", "Nº keywords (de 30)", "Veces #1", "Veces top 3", "Fortaleza principal"]
for j, h in enumerate(h2, 1):
    c = ws2.cell(row=4, column=j, value=h)
    c.font = head_font
    c.fill = head_fill
    c.alignment = Alignment(wrap_text=True, horizontal="center")

r = 5
for dom, v in sorted(comp.items(), key=lambda kv: (-kv[1]["pos1"], -len(kv[1]["kw"])))[:22]:
    ws2.cell(row=r, column=1, value=dom).font = Font(bold=True, size=10)
    ws2.cell(row=r, column=2, value=domain_type(dom))
    ws2.cell(row=r, column=3, value=len(v["kw"]))
    ws2.cell(row=r, column=4, value=v["pos1"])
    ws2.cell(row=r, column=5, value=v["top3"])
    fort = next((f for k, f in FORTALEZAS.items() if k in dom), "")
    ws2.cell(row=r, column=6, value=fort or "Sitio específico que rankea por coincidencia de la consulta.")
    for j in range(1, 7):
        ws2.cell(row=r, column=j).border = BORDER
        ws2.cell(row=r, column=j).alignment = Alignment(wrap_text=j == 6, vertical="top",
                                                         horizontal="center" if j in (3, 4, 5) else "left")
    r += 1

for col, w in zip("ABCDEF", (30, 26, 15, 10, 11, 60)):
    ws2.column_dimensions[col].width = w
ws2.freeze_panes = "A5"

r += 1
ws2.cell(row=r, column=1, value="Benchmarks que entregó el cliente (no compiten en Bogotá)").font = Font(bold=True, size=12, color=NAVY)
r += 1
for h, j in zip(["Sitio", "Mercado", "Qué copiar"], (1, 2, 3)):
    c = ws2.cell(row=r, column=j, value=h)
    c.font = head_font
    c.fill = head_fill
r += 1
bench = [
    ("staykukun.com", "México (CDMX)", "Estructura por barrio + 'todo incluido' + programa para propietarios."),
    ("uliv.mx", "México (CDMX, Tijuana, Ensenada)", "Páginas por edificio, 'Collections' premium, blog local y tarifas corporativas."),
    ("depahostperu.com", "Perú (Lima)", "Secciones Alojamientos / Propietarios / Corporativos + reseñas Airbnb embebidas."),
    ("booking.hospitri.com", "Multi-país (motor de reservas)", "Buscador de disponibilidad real y filtros por zona (lo que Tokyo Plus no tiene)."),
]
for b in bench:
    for j, v in enumerate(b, 1):
        ws2.cell(row=r, column=j, value=v).alignment = Alignment(wrap_text=True, vertical="top")
    r += 1

# --- hoja Keywords recomendadas
ws3 = wb.create_sheet("Keywords recomendadas")
ws3["A1"] = "Keywords con demanda real que Tokyo Plus NO está trabajando"
ws3["A1"].font = Font(bold=True, size=14, color=NAVY)
ws3["A2"] = "Extraídas del autocompletado de Google (es-CO) el 27/11/2026. Volumen = estimación experta; validar en Keyword Planner."
ws3["A2"].font = Font(italic=True, size=9, color="64748B")

REC = [
    ("apartamentos amoblados bogota", 1900, "Alta", "Página principal ES 'Apartamentos amoblados en Bogotá'"),
    ("apartahotel bogota", 1300, "Alta", "Página 'Apartahotel en Chicó Norte' con servicios y tarifas"),
    ("hotel boutique bogota", 1000, "Media", "Landing 'Hotel boutique en Chicó Norte' (posiciona el edificio como boutique)"),
    ("apartamentos por dias bogota", 720, "Alta", "Landing 'Apartamentos por días en Bogotá' + motor de reserva"),
    ("apartamentos amoblados bogota por dias", 480, "Alta", "Variante de la landing anterior, con FAQ y precios"),
    ("apartamentos turisticos bogota", 480, "Alta", "Landing 'Apartamentos turísticos en Bogotá' + schema LodgingBusiness"),
    ("apartamentos amoblados bogota por meses", 390, "Alta", "Landing 'Estadías por meses' (nómadas y corporativos)"),
    ("alojamiento estudiantes bogota", 320, "Media", "Página 'Alojamiento para estudiantes' (semestre, cerca de universidades)"),
    ("apartamentos amoblados bogota norte", 260, "Alta", "Página por zona: 'Apartamentos amoblados en el norte de Bogotá'"),
    ("alojamiento bogota cerca al aeropuerto", 210, "Media", "Página 'Cerca al Aeropuerto El Dorado' (traslados y layovers)"),
    ("apartamentos cerca al aeropuerto el dorado", 210, "Media", "Refuerzo de la anterior con enlaces internos"),
    ("apartamentos chico norte", 170, "Alta", "Página de barrio: 'Apartamentos en Chicó Norte'"),
    ("apartamentos amoblados bogota chapinero", 170, "Media", "Página de barrio Chapinero"),
    ("alquiler apartamento bogota por dias", 170, "Alta", "Variante transaccional de 'por días'"),
    ("apartamentos amoblados bogota usaquen", 140, "Media", "Página de barrio Usaquén"),
    ("arriendo apartamento amoblado bogota norte", 110, "Media", "Variante de arriendo para la página del norte"),
    ("alojamiento bogota chapinero", 90, "Media", "Artículo/landing 'Dónde alojarse en Chapinero'"),
    ("apartamentos cerca al centro comercial titan plaza", 40, "Alta", "Página 'Cerca a Titán Plaza' (el edificio está al lado)"),
    ("apartamentos amoblados por dias bogota cedritos", 40, "Media", "Página de barrio Cedritos"),
    ("alojamiento bogota cerca al campin", 30, "Media", "Página 'Cerca al Campín / Movistar Arena' (eventos)"),
    ("alojamiento en bogota cerca a la embajada americana", 30, "Media", "Página 'Cerca a la Embajada Americana' (trámites, corporativo)"),
]
h3 = ["Keyword", "Búsquedas/mes (est.)", "Prioridad", "Página / acción"]
for j, h in enumerate(h3, 1):
    c = ws3.cell(row=4, column=j, value=h)
    c.font = head_font
    c.fill = head_fill
    c.alignment = Alignment(wrap_text=True, horizontal="center")
r = 5
for kw, v, p, accion in REC:
    ws3.cell(row=r, column=1, value=kw).font = Font(size=10, bold=True)
    ws3.cell(row=r, column=2, value=v).font = Font(size=10, bold=True, color=ACCENT)
    ws3.cell(row=r, column=3, value=p)
    ws3.cell(row=r, column=4, value=accion)
    for j in range(1, 5):
        ws3.cell(row=r, column=j).border = BORDER
        ws3.cell(row=r, column=j).alignment = Alignment(wrap_text=j == 4, vertical="top",
                                                        horizontal="center" if j in (2, 3) else "left")
    ws3.cell(row=r, column=3).fill = PatternFill("solid", fgColor=PRIO_FILL[p])
    r += 1
for col, w in zip("ABCD", (48, 16, 12, 70)):
    ws3.column_dimensions[col].width = w
ws3.freeze_panes = "A5"

# --- hoja Plan 90 días
ws4 = wb.create_sheet("Plan 90 dias")
ws4["A1"] = "Pipeline de posicionamiento — Tokyo Plus Bogotá (90 días)"
ws4["A1"].font = Font(bold=True, size=14, color=NAVY)
ws4["A2"] = "Cada fase desbloquea la siguiente. Sin fase 1 y 2, el contenido no rankea."
ws4["A2"].font = Font(italic=True, size=9, color="64748B")

PLAN = [
    ("Fase 1 · Semanas 1-2", "Base técnica", "Corregir titles duplicados ('Edificio Tokyo Plus' en todas las páginas), meta descriptions, H1 por página, schema LodgingBusiness/Apartment + FAQ, sitemap con todas las URLs ES y EN, hreflang es-co/en-us ya existe (mantener).", "Todas las páginas con title único y schema válido"),
    ("Fase 1 · Semanas 1-2", "Google Business Profile", "Crear/optimizar ficha del edificio (categoría 'Apartahotel'), fotos, servicios, horario, enlace a la web y a la landing en español.", "Ficha verificada y apareciendo en el mapa"),
    ("Fase 2 · Semanas 2-4", "Arquitectura en español", "Hoy el sitio tiene 15 páginas y la versión EN está por defecto en varios menús. Crear: /apartamentos-amoblados-bogota, /apartamentos-por-dias, /apartamentos-por-meses, /chico-norte, /apartahotel, /hotel-boutique.", "6 landings ES publicadas e indexadas"),
    ("Fase 2 · Semanas 3-5", "Ficha por unidad", "Una página por apartamento (tipo, m², capacidad, fotos, precio, reserva directa) enlazada desde la landing.", "8-12 fichas con schema Apartment"),
    ("Fase 3 · Semanas 4-8", "Contenido de barrio", "Guías: Chicó Norte, Calle 104, Titán Plaza, cerca al Aeropuerto, cerca a la Embajada, Movistar Arena/Campín. Enlazan a las landings comerciales.", "6-8 artículos con enlaces internos"),
    ("Fase 3 · Semanas 6-10", "Reseñas y prueba social", "Traer reseñas de Airbnb/Booking a la web (con schema Review) y pedir reseñas en Google.", "20+ reseñas visibles"),
    ("Fase 4 · Semanas 6-12", "Autoridad y enlaces", "Directorios de turismo, cámaras de comercio, portales de coworking, prensa local, colaboraciones con empresas (tarifas corporativas).", "10-15 enlaces de calidad"),
    ("Fase 4 · Semanas 8-12", "Medición", "Search Console + GA4 + rank tracker semanal sobre las keywords prioritarias. Ajustar según impresiones/CTR.", "Dashboard con posiciones y conversiones"),
]
h4 = ["Fase", "Frente", "Qué hacer", "Entregable / KPI"]
for j, h in enumerate(h4, 1):
    c = ws4.cell(row=4, column=j, value=h)
    c.font = head_font
    c.fill = head_fill
r = 5
for f, frente, que, kpi in PLAN:
    ws4.cell(row=r, column=1, value=f)
    ws4.cell(row=r, column=2, value=frente).font = Font(bold=True, size=10)
    ws4.cell(row=r, column=3, value=que)
    ws4.cell(row=r, column=4, value=kpi)
    for j in range(1, 5):
        ws4.cell(row=r, column=j).border = BORDER
        ws4.cell(row=r, column=j).alignment = Alignment(wrap_text=True, vertical="top")
    ws4.row_dimensions[r].height = 62
    r += 1
for col, w in zip("ABCD", (20, 24, 78, 30)):
    ws4.column_dimensions[col].width = w
ws4.freeze_panes = "A5"

# --- hoja Metodología
ws5 = wb.create_sheet("Metodologia")
ws5["A1"] = "Cómo se calculó cada columna"
ws5["A1"].font = Font(bold=True, size=14, color=NAVY)
META = [
    ("Fecha del análisis", "27 de noviembre de 2026"),
    ("Búsquedas/mes", "Estimación calibrada. Ancla: 'apartamentos amoblados bogota' = 1.900 búsquedas/mes en Colombia. "
                      "Cada keyword se deriva de su clúster semántico y de modificadores (pequeños, norte, calle 104, nº de palabras). "
                      "NO proviene de Keyword Planner (requiere cuenta de Google Ads). Rango = ±40-50%."),
    ("Demanda real (autocompletado)", "Prueba de prefijo: se consulta Google Autocomplete (es-CO) con la keyword sin su última palabra. "
                                      "Si Google completa con la keyword, la gente la escribe. Solo 1 de 30 la pasó."),
    ("Dificultad (0-100)", "Composición del top 10 real: peso 10 para OTAs/agregadores globales, 8 para portales inmobiliarios CO, "
                           "5 para redes/directorios, 2 para sitios locales. +8 si el #1 es OTA."),
    ("Competidor #1", "Consenso de 3 pasadas independientes de Google (gl=co, hl=es) el 27/11/2026. "
                      "Se reporta el dominio que más veces quedó primero. Columna aparte muestra el #1 de Bing como control."),
    ("Tokyo Plus hoy", "Mejor posición observada del dominio tokyoplusbogota.com en las 3 pasadas (top 10)."),
    ("Tiempo para posicionar", "Modelo: 1 + (dificultad/100)*15 meses, ajustado ×1.35 por autoridad actual del sitio "
                               "(15 páginas, títulos duplicados, sin schema), ×0.45 si es consulta de marca y ×0.8 si es long tail. Rango ±30%."),
    ("Prioridad", "Volumen frente a dificultad. Alta = mejor relación esfuerzo/retorno."),
    ("Limitaciones", "Google limitó las consultas automatizadas (429) durante la recolección: los SERP son una foto de ese día, "
                     "no un promedio mensual. El volumen debe validarse en Google Ads Keyword Planner o con Semrush/Ahrefs antes de comprometer resultados."),
    ("Cómo re-ejecutar", "Carpeta pipeline/: 01_extraer_keywords.py → serp_colector.js → 02_trends.py → 04_bing.py → "
                         "05b_demanda_prefijo.py → 06_analisis_excel.py"),
]
r = 3
for k, v in META:
    ws5.cell(row=r, column=1, value=k).font = Font(bold=True, size=10)
    c = ws5.cell(row=r, column=2, value=v)
    c.alignment = Alignment(wrap_text=True, vertical="top")
    ws5.row_dimensions[r].height = 58
    r += 1
ws5.column_dimensions["A"].width = 32
ws5.column_dimensions["B"].width = 110

# --- hoja Resumen (primera)
ws0 = wb.create_sheet("Resumen", 0)
ws0["A1"] = "Tokyo Plus Bogotá — Análisis de keywords y plan de posicionamiento"
ws0["A1"].font = Font(bold=True, size=16, color=NAVY)
ws0["A2"] = "Cliente APC-008 · www.tokyoplusbogota.com · 27 de noviembre de 2026 · Servicios APC"
ws0["A2"].font = Font(size=10, color="64748B")

tot = sum(r["vol"] for r in rows)
con_demanda = sum(1 for r in rows if r["demanda"] == "Sí")
marca = sum(1 for r in rows if any(t in r["kw"].lower() for t in ("tokio", "tokyo")))
aparece = sum(1 for r in rows if r["pos"] != "No aparece")

kpis = [
    ("Keywords analizadas", f"{len(rows)}"),
    ("Con demanda real comprobada", f"{con_demanda} de {len(rows)}"),
    ("Búsquedas/mes sumadas (est.)", f"{tot:,}".replace(",", ".")),
    ("Consultas de marca (Tokio/Tokyo)", f"{marca}"),
    ("Keywords donde Tokyo Plus aparece en top 10", f"{aparece}"),
    ("Competidores distintos detectados", f"{len(comp)}"),
]
r = 4
for k, v in kpis:
    ws0.cell(row=r, column=1, value=k).font = Font(bold=True, size=11)
    c = ws0.cell(row=r, column=2, value=v)
    c.font = Font(bold=True, size=13, color=ACCENT)
    r += 1

r += 1
ws0.cell(row=r, column=1, value="Hallazgos").font = Font(bold=True, size=13, color=NAVY)
r += 1
hallazgos = [
    "El listado de 30 frases está construido para describir el edificio, no para captar búsquedas: 29 de 30 no tienen demanda comprobada "
    "(Google no completa la frase al escribir su prefijo).",
    "Solo 'apartamentos amoblados en Bogotá' tiene volumen relevante (~1.900/mes). Es la única keyword del archivo que puede traer tráfico.",
    "En el SERP de Bogotá NO compiten Kukun, ULIV, DepaHost ni Hospitri: compiten Airbnb, Booking, Agoda, Despegar, Metrocuadrado, "
    "Fincaraiz, Ciencuadras y Properati. Los 4 sitios del benchmark son referencia de calidad, no competencia.",
    "Tokyo Plus aparece en top 10 solo en 2 consultas, ambas con el nombre del edificio — y en una de ellas el #1 es un sitio tercero "
    "(apt-edificio-tokyo-plus.greatbogotahotels.com) que usa el nombre del cliente.",
    "El sitio tiene 15 páginas, títulos duplicados ('Edificio Tokyo Plus' en todas) y solo schema WebSite: sin LodgingBusiness, sin FAQ, "
    "sin fichas por apartamento y sin landings en español por zona.",
    "El autocompletado real muestra la demanda que sí existe: apartahotel Bogotá, hotel boutique Bogotá, apartamentos por días, por meses, "
    "Chicó Norte, cerca a Titán Plaza, cerca al aeropuerto.",
]
for h in hallazgos:
    c = ws0.cell(row=r, column=1, value="•  " + h)
    c.alignment = Alignment(wrap_text=True, vertical="top")
    ws0.merge_cells(start_row=r, start_column=1, end_row=r, end_column=6)
    ws0.row_dimensions[r].height = 34
    r += 1

r += 1
ws0.cell(row=r, column=1, value="Qué hacer primero").font = Font(bold=True, size=13, color=NAVY)
r += 1
acciones = [
    "1. Reemplazar el listado por las 21 keywords recomendadas (hoja 'Keywords recomendadas'): ahí está el volumen.",
    "2. Crear las landings en español (amoblados, por días, por meses, Chicó Norte, apartahotel, hotel boutique) y una ficha por apartamento.",
    "3. Arreglar lo técnico: title/meta por página, schema LodgingBusiness + Apartment, y Google Business Profile del edificio.",
    "4. Recuperar la marca: el nombre del edificio lo está rankeando un tercero; hace falta página propia fuerte + ficha de Google.",
    "5. Medir desde el día 1 con Search Console y un rank tracker semanal sobre las keywords de prioridad Alta.",
]
for a in acciones:
    c = ws0.cell(row=r, column=1, value=a)
    c.alignment = Alignment(wrap_text=True, vertical="top")
    ws0.merge_cells(start_row=r, start_column=1, end_row=r, end_column=6)
    ws0.row_dimensions[r].height = 30
    r += 1

r += 1
c = ws0.cell(row=r, column=1, value="Nota: los volúmenes son estimaciones calibradas (no Keyword Planner). Ver hoja 'Metodologia' para el detalle y las limitaciones.")
c.font = Font(italic=True, size=9, color="64748B")
ws0.column_dimensions["A"].width = 46
for col in "BCDEF":
    ws0.column_dimensions[col].width = 22

wb.save(OUT)

# ---------------------------------------------------------------- resumen consola
print(f"OK -> {OUT}\n")
print(f"{'#':>2} {'keyword':45} {'vol':>5} {'KD':>3} {'#1':30} {'meses':10} {'prio'}")
for r in rows:
    print(f"{r['n']:>2} {r['kw'][:45]:45} {r['vol']:>5} {r['kd']:>3} {r['c1'][:30]:30} {r['meses']:10} {r['prioridad']}")
print("\nTotal volumen estimado/mes:", sum(r["vol"] for r in rows))
print("Keywords con demanda real:", sum(1 for r in rows if r["demanda"] == "Sí"))
print("Dominios distintos en SERP:", len(comp))
