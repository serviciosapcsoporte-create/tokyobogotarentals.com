import json
import openpyxl

SRC = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008\CAPCOMstudio_Keywords_Tokio_Corregidas.xlsx"
OUT = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008\pipeline\keywords_input.json"

wb = openpyxl.load_workbook(SRC)
ws = wb.worksheets[0]
kws = []
for row in ws.iter_rows(min_row=5, max_col=2, values_only=True):
    if row[0] is None or row[1] is None:
        continue
    try:
        int(row[0])
    except (TypeError, ValueError):
        continue
    kws.append(str(row[1]).strip())

with open(OUT, "w", encoding="utf-8") as f:
    json.dump({"keywords": kws}, f, ensure_ascii=False, indent=2)

print(f"{len(kws)} keywords -> {OUT}")
for i, k in enumerate(kws, 1):
    print(i, k)
