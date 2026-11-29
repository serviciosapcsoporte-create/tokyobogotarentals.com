"""APC-008 · Prepara el material gráfico real de Tokyo Plus para la web nueva.

Lee el ZIP original (no requiere descomprimir a mano), clasifica las 58 fotos por
categoría, las renombra con nombres SEO y las convierte a WebP optimizado.

Uso: python 08_preparar_imagenes.py
Salida: ..\tokyo-plus-site\public\images\**  +  manifest.json
"""
import json
import os
import sys
import zipfile

from PIL import Image, ImageOps

sys.stdout.reconfigure(encoding="utf-8")

BASE = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008"
ZIP = os.path.join(BASE, "capcomstudio_entrega-final-tokyo_02_2026-11-06_2125.zip")
OUT = os.path.join(BASE, "tokyo-plus-site", "public", "images")

# clave = "H/28" habitación, "C/14" área común -> ruta SEO relativa (sin extensión)
MAP = {
    # --- HERO (fotografía arquitectónica de alto impacto) ---
    "C/14": "hero/hero-terraza-panoramica-tokyo-plus-chico-norte",
    "H/28": "hero/hero-apartamento-amoblado-diseno-japones",
    # --- APARTAMENTOS (interiores reales) ---
    "H/29": "apartamentos/apartamento-cocina-equipada-bano-completo-bogota",
    "H/30": "apartamentos/apartamento-bano-ducha-amoblado-bogota",
    "H/31": "apartamentos/apartamento-cocina-estanteria-electrodomesticos",
    "H/32": "apartamentos/apartamento-comedor-mesa-dos-sillas-bogota",
    "H/33": "apartamentos/apartamento-cocina-moderna-grifo-negro",
    "H/34": "apartamentos/apartamento-comedor-mesa-y-sillas",
    "H/35": "apartamentos/apartamento-dormitorio-cama-y-escritorio",
    "H/36": "apartamentos/apartamento-cocina-lavaplatos-negra",
    "H/37": "apartamentos/apartamento-puerta-entrada-minimalista",
    "H/39": "apartamentos/apartamento-bano-lavamanos-y-espejo",
    "H/40": "apartamentos/apartamento-sala-dormitorio-luz-natural",
    "H/41": "apartamentos/apartamento-comedor-abierto-a-cocina",
    "H/42": "apartamentos/apartamento-dormitorio-con-vista-a-comedor",
    "H/43": "apartamentos/apartamento-pasillo-y-puertas-interiores",
    "H/44": "apartamentos/apartamento-cocina-y-comedor-integrados",
    "H/45": "apartamentos/apartamento-refrigerador-y-cocina-equipada",
    "H/46": "apartamentos/apartamento-bano-banera-y-lavamanos",
    "H/47": "apartamentos/apartamento-comedor-mesa-redonda",
    "H/48": "apartamentos/apartamento-cocina-y-zona-de-estar",
    "H/49": "apartamentos/apartamento-cocina-barra-y-electrodomesticos",
    "H/50": "apartamentos/apartamento-bano-moderno-ducha",
    "H/51": "apartamentos/apartamento-dormitorio-ventanal-ciudad",
    "H/52": "apartamentos/apartamento-puerta-corrediza-interior",
    "H/53": "apartamentos/apartamento-comedor-para-dos-personas",
    "H/54": "apartamentos/apartamento-dormitorio-con-comedor-amoblado",
    "H/55": "apartamentos/apartamento-puertas-interiores-detalle",
    "H/56": "apartamentos/apartamento-estudio-cocina-y-comedor",
    "H/57": "apartamentos/apartamento-cocina-lavadora-y-refrigerador",
    "H/58": "apartamentos/apartamento-bano-banera-y-toallas",
    "H/59": "apartamentos/apartamento-dormitorio-ventanales-amplios",
    "H/60": "apartamentos/apartamento-estudio-pared-verde-y-cama",
    # --- AMENIDADES ---
    "C/1": "amenities/terraza/terraza-panoramica-acceso-tokyo-plus",
    "C/2": "amenities/terraza/terraza-panoramica-vista-ciudad-bogota",
    "C/3": "amenities/terraza/terraza-puertas-rojas-edificio-tokyo-plus",
    "C/4": "amenities/terraza/terraza-mobiliario-urbano-tokyo-plus",
    "C/5": "amenities/terraza/terraza-pasarela-y-vista-bogota",
    "C/6": "amenities/terraza/terraza-detalle-arquitectura-roja",
    "C/7": "amenities/gym/gimnasio-24-7-cintas-y-pesas-tokyo-plus",
    "C/8": "amenities/coworking/coworking-sala-reunion-madera-tokyo-plus",
    "C/9": "amenities/coworking/coworking-sala-de-juntas-tokyo-plus",
    "C/10": "amenities/coworking/coworking-espacio-colaborativo-sillon",
    "C/11": "amenities/coworking/coworking-sala-reunion-con-cocina",
    "C/12": "amenities/coworking/coworking-sala-juntas-pizarra",
    "C/13": "amenities/gym/gimnasio-cintas-vista-terraza-tokyo-plus",
    "C/15": "amenities/gym/gimnasio-muros-deportivos-tokyo-plus",
    "C/16": "amenities/recepcion/recepcion-sala-estar-sillon-azul",
    "C/17": "amenities/gym/gimnasio-equipamiento-pesas-tokyo-plus",
    "C/18": "amenities/terraza/terraza-muebles-colores-vista-bogota",
    "C/19": "amenities/coworking/coworking-puesto-trabajo-y-sillas",
    "C/22": "amenities/coworking/coworking-sala-colaborativa-sillas-naranjas",
    "C/23": "amenities/coworking/coworking-sala-juntas-mesa-blanca",
    "C/24": "amenities/recepcion/recepcion-tokyo-plus-sillon-azul",
    "C/25": "amenities/recepcion/recepcion-pared-decorativa-escritorio",
    "C/26": "amenities/recepcion/lobby-tokyo-plus-diseno-japandi",
    "C/27": "amenities/recepcion/lobby-recepcion-luz-natural",
    # --- ENTORNO (vistas reales desde el edificio) ---
    "C/20": "entorno/vista-urbana-chico-norte-desde-terraza",
    "C/21": "entorno/vista-bogota-norte-desde-terraza-tokyo-plus",
}

ANCHOS = {"hero": 1920, "apartamentos": 1200, "amenities": 1200, "entorno": 1400}


def main():
    os.makedirs(OUT, exist_ok=True)
    manifest = []
    with zipfile.ZipFile(ZIP) as z:
        for info in z.infolist():
            if info.is_dir() or not info.filename.lower().endswith(".jpg"):
                continue
            carpeta, numero = info.filename.split("/")[1:3]
            key = ("H" if carpeta == "Habitacion" else "C") + "/" + numero.split(".")[0]
            if key not in MAP:
                print("SIN MAPEAR:", key, info.filename)
                continue
            rel = MAP[key]
            ancho = ANCHOS[rel.split("/")[0]]
            dst = os.path.join(OUT, rel + ".webp")
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            with z.open(info) as f:
                im = ImageOps.exif_transpose(Image.open(f)).convert("RGB")
            original = (im.width, im.height)
            if im.width > ancho:
                alto = round(im.height * ancho / im.width)
                im = im.resize((ancho, alto), Image.LANCZOS)
            im.save(dst, "WEBP", quality=82, method=6)
            manifest.append({
                "origen": info.filename,
                "web": "/images/" + rel + ".webp",
                "original_px": list(original),
                "web_px": [im.width, im.height],
                "bytes": os.path.getsize(dst),
            })
            print(f"  {info.filename:48} -> {rel}.webp ({os.path.getsize(dst)//1024} KB)")

    manifest.sort(key=lambda x: x["web"])
    with open(os.path.join(OUT, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump({"total": len(manifest), "imagenes": manifest}, f, ensure_ascii=False, indent=2)
    total = sum(x["bytes"] for x in manifest)
    print(f"\nOK: {len(manifest)} imagenes, {total/1024/1024:.2f} MB WebP -> {OUT}")


if __name__ == "__main__":
    main()
