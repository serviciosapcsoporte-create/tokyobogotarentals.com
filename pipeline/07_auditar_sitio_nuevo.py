"""APC-008 · Paso 07 del pipeline: audita la web nueva y la cruza con el plan.

Lee `sitio_nuevo_audit.json` (lo genera auditar_sitio.js con el DOM renderizado)
y agrega/actualiza la hoja "Sitio nuevo" en el Excel de análisis.

Comprueba:
  - metadatos (title, description, canonical, og, lang)
  - jerarquía de encabezados y volumen de texto
  - datos estructurados (JSON-LD) que el plan exige: LodgingBusiness, FAQPage
  - imágenes sin alt y enlaces placeholder (redes sociales genéricas)
  - cobertura de las keywords del plan dentro del copy visible
  - errores de consola del navegador
"""
import json
import os

import openpyxl
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

BASE = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008"
PIPE = os.path.join(BASE, "pipeline")
XLSX = os.path.join(BASE, "CAPCOMstudio_Keywords_Tokio_Analisis.xlsx")
AUDIT = os.path.join(PIPE, "sitio_nuevo_audit.json")

NAVY = "0F172A"
BORDER = Border(*[Side(style="thin", color="CBD5E1")] * 4)
head_font = Font(bold=True, color="FFFFFF", size=10)
head_fill = PatternFill("solid", fgColor=NAVY)


def main():
    if not os.path.exists(AUDIT):
        print(f"Falta {AUDIT}. Corre primero: node auditar_sitio.js <url>")
        return
    a = json.load(open(AUDIT, encoding="utf-8"))
    r = a["resumen"]

    checks = []

    def chk(nombre, ok, detalle, esperado="", severidad="Media"):
        checks.append({
            "check": nombre,
            "estado": "OK" if ok else "FALLA",
            "detalle": detalle,
            "esperado": esperado,
            "severidad": "—" if ok else severidad,
        })

    t_len = r["title_len"]
    chk("Title", 30 <= t_len <= 60, f"{t_len} caracteres · {a['title'][:90]}", "30-60 caracteres", "Alta")
    d_len = r["desc_len"]
    chk("Meta description", 70 <= d_len <= 160, f"{d_len} caracteres", "70-160 caracteres", "Alta")
    chk("Un solo H1", r["h1_count"] == 1, f"{r['h1_count']} H1: {' / '.join(a['h1'])[:100]}", "exactamente 1", "Alta")
    chk("Jerarquía H2", r["h2_count"] >= 4, f"{r['h2_count']} H2", "4 o más", "Media")
    chk("Volumen de texto", r["palabras"] >= 350, f"{r['palabras']} palabras", "350+ (home ligera; detalle en subpáginas)", "Media")
    chk("Idioma declarado", (a.get("lang") or "") == "es", f"lang='{a.get('lang')}'", "lang='es'", "Media")
    chk("Canonical", bool(a.get("canonical")), a.get("canonical") or "sin canonical", "1 canonical", "Media")
    chk("Open Graph", bool(a.get("ogTitle") and a.get("ogImage")),
        f"og:title={'sí' if a.get('ogTitle') else 'no'} · og:image={'sí' if a.get('ogImage') else 'no'}",
        "og:title + og:image", "Media")

    ld = a.get("jsonld") or []
    chk("Datos estructurados", bool(ld), f"{len(ld)} bloque(s): {', '.join(map(str, ld)) or 'ninguno'}", "JSON-LD presente", "Alta")
    chk("Schema LodgingBusiness", any("Lodging" in str(x) or "Hotel" in str(x) or "Apartment" in str(x) for x in ld),
        "tipo de alojamiento en JSON-LD", "LodgingBusiness/Apartment", "Alta")
    chk("Schema FAQPage", any("FAQ" in str(x) for x in ld), "FAQ en JSON-LD", "FAQPage", "Baja")

    chk("Imágenes con alt", r["imagenes_sin_alt"] == 0,
        f"{r['imagenes_sin_alt']} de {r['imagenes']} sin alt", "0 sin alt", "Media")
    chk("Imágenes cargan", r.get("imagenes_rotas", 0) == 0,
        f"{r.get('imagenes_rotas', 0)} de {r['imagenes']} no cargaron", "0 rotas", "Alta")
    chk("Enlaces placeholder", len(r["enlaces_placeholder"]) == 0,
        ", ".join(r["enlaces_placeholder"]) or "ninguno", "redes con URL real", "Baja")
    chk("Sin enlaces al sitio anterior", len(r.get("enlaces_legacy", [])) == 0,
        ", ".join(r.get("enlaces_legacy", [])) or "ninguno", "0 enlaces a tokyoplusbogota.com", "Alta")
    chk("Guías locales", r.get("guias_locales", 0) == 7,
        f"{r.get('guias_locales', 0)} de 7 accesos compactos (desayunos, instructivos, transporte, aseo, lava y seca, políticas, propietarios)",
        "7 accesos", "Media")
    chk("Errores de consola", len(r["errores_consola"]) == 0,
        f"{len(r['errores_consola'])} error(es)", "0 errores", "Alta")
    chk("Cobertura de keywords", r["keywords_presentes"] >= r["keywords_total"] * 0.6,
        f"{r['keywords_presentes']} de {r['keywords_total']} en el copy",
        "60% o más", "Media")

    wb = openpyxl.load_workbook(XLSX)
    if "Sitio nuevo" in wb.sheetnames:
        del wb["Sitio nuevo"]
    ws = wb.create_sheet("Sitio nuevo", 2)

    ws["A1"] = "Auditoría de la web nueva (muestra) contra el plan de keywords"
    ws["A1"].font = Font(bold=True, size=14, color=NAVY)
    ws["A2"] = f"URL: {a['url']} · auditada el {a['fecha'][:10]} · {r['palabras']} palabras · {r['imagenes']} imágenes"
    ws["A2"].font = Font(italic=True, size=9, color="64748B")

    heads = ["Check", "Estado", "Detalle", "Esperado", "Severidad"]
    for j, h in enumerate(heads, 1):
        c = ws.cell(row=4, column=j, value=h)
        c.font = head_font
        c.fill = head_fill
        c.alignment = Alignment(horizontal="center")

    row = 5
    for c_ in checks:
        for j, k in enumerate(["check", "estado", "detalle", "esperado", "severidad"], 1):
            cell = ws.cell(row=row, column=j, value=c_[k])
            cell.border = BORDER
            cell.alignment = Alignment(wrap_text=j == 3, vertical="top")
            cell.font = Font(size=10)
        ws.cell(row=row, column=2).fill = PatternFill(
            "solid", fgColor="DCFCE7" if c_["estado"] == "OK" else "FEE2E2")
        row += 1

    row += 1
    ws.cell(row=row, column=1, value="Cobertura de keywords en el copy visible").font = Font(bold=True, size=12, color=NAVY)
    row += 1
    for h, j in zip(["Keyword", "¿Aparece?"], (1, 2)):
        c = ws.cell(row=row, column=j, value=h)
        c.font = head_font
        c.fill = head_fill
    row += 1
    for k in a["keywords"]:
        ws.cell(row=row, column=1, value=k["keyword"]).border = BORDER
        c = ws.cell(row=row, column=2, value="Sí" if k["presente"] else "No")
        c.border = BORDER
        c.fill = PatternFill("solid", fgColor="DCFCE7" if k["presente"] else "FEF3C7")
        row += 1

    for col, w in zip("ABCDE", (30, 12, 70, 26, 12)):
        ws.column_dimensions[col].width = w
    ws.freeze_panes = "A5"

    wb.save(XLSX)

    ok = sum(1 for c_ in checks if c_["estado"] == "OK")
    print(f"\n{ok}/{len(checks)} checks OK · keywords {r['keywords_presentes']}/{r['keywords_total']}")
    for c_ in checks:
        print(f"  [{c_['estado']:5}] {c_['check']:26} {c_['detalle'][:70]}")
    print(f"\nHoja 'Sitio nuevo' agregada a {os.path.basename(XLSX)}")


if __name__ == "__main__":
    main()
