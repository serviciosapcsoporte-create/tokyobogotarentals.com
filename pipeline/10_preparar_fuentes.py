"""APC-008 · Autoaloja las 2 fuentes de marca para eliminar el CSS bloqueante de Google Fonts.

Descarga el woff2 `latin` (cubre á, é, í, ó, ú, ñ) de DM Sans y Manrope.
Uso: python 10_preparar_fuentes.py
"""
import os
import re
import sys
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")

BASE = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008\tokyo-plus-site"
OUT = os.path.join(BASE, "public", "fonts")
CSS_URL = (
    "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700"
    "&family=Manrope:wght@400;500;600;700;800&display=swap"
)
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
ARCHIVOS = {"DM Sans": "dm-sans-latin.woff2", "Manrope": "manrope-latin.woff2"}


def main():
    os.makedirs(OUT, exist_ok=True)
    css = urllib.request.urlopen(urllib.request.Request(CSS_URL, headers={"User-Agent": UA}), timeout=60).read().decode("utf-8")
    patron = r"/\* latin \*/\s*@font-face\s*\{[^}]*font-family:\s*'([^']+)'[^}]*src:\s*url\(([^)]+)\)"
    encontrados = {}
    for familia, url in re.findall(patron, css):
        if familia in ARCHIVOS and familia not in encontrados:
            encontrados[familia] = url
    for familia, nombre in ARCHIVOS.items():
        if familia not in encontrados:
            print(f"FALTA URL para {familia}")
            continue
        datos = urllib.request.urlopen(urllib.request.Request(encontrados[familia], headers={"User-Agent": UA}), timeout=60).read()
        ruta = os.path.join(OUT, nombre)
        open(ruta, "wb").write(datos)
        print(f"OK {familia} -> {nombre} ({len(datos)//1024} KB)")


if __name__ == "__main__":
    main()
