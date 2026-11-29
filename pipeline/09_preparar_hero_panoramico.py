"""APC-008 · Genera versiones panorámicas 16:9 de las fotos 20 y 21 del ZIP.

Fuentes: Entrega Final TOKYO_02/Areas comunes/20.jpg y 21.jpg.
Punto focal vertical del 45% (equivalente a object-position center 45%).
Idempotente; actualiza manifest.json.
"""
import io
import json
import os
import sys
import zipfile

from PIL import Image, ImageOps

sys.stdout.reconfigure(encoding="utf-8")

BASE = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008"
ZIP = os.path.join(BASE, "capcomstudio_entrega-final-tokyo_02_2026-11-06_2125.zip")
OUT_DIR = os.path.join(BASE, "tokyo-plus-site", "public", "images", "hero")
MANIFEST = os.path.join(BASE, "tokyo-plus-site", "public", "images", "manifest.json")
FOTOS = (20, 21)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    manifest = json.load(open(MANIFEST, encoding="utf-8"))
    with zipfile.ZipFile(ZIP) as z:
        for n in FOTOS:
            entry = f"Entrega Final TOKYO_02/Areas comunes/{n}.jpg"
            im = ImageOps.exif_transpose(Image.open(io.BytesIO(z.read(entry)))).convert("RGB")
            w, h = im.size
            crop_h = round(w * 9 / 16)
            top = round((h - crop_h) * 0.45)
            im = im.crop((0, top, w, top + crop_h)).resize((1920, 1080), Image.LANCZOS)

            name = f"hero-panoramico-tokyo-plus-chico-norte-{n}-1920x1080.webp"
            dst = os.path.join(OUT_DIR, name)
            im.save(dst, "WEBP", quality=84, method=6)
            rel = "/images/hero/" + name
            manifest["imagenes"] = [x for x in manifest["imagenes"] if x["web"] != rel]
            manifest["imagenes"].append({
                "origen": entry,
                "web": rel,
                "original_px": [w, h],
                "web_px": [1920, 1080],
                "bytes": os.path.getsize(dst),
            })
            print(f"OK foto {n}: {rel} ({os.path.getsize(dst)//1024} KB, recorte top={top}px)")

    manifest["imagenes"].sort(key=lambda x: x["web"])
    manifest["total"] = len(manifest["imagenes"])
    with open(MANIFEST, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    # OG image 1200x630 a partir de la foto elegida (21)
    from PIL import Image as PILImage
    og = PILImage.open(os.path.join(OUT_DIR, "hero-panoramico-tokyo-plus-chico-norte-21-1920x1080.webp")).convert("RGB")
    og = og.resize((1200, 675), PILImage.LANCZOS).crop((0, 22, 1200, 652))
    og_dst = os.path.join(BASE, "tokyo-plus-site", "public", "images", "og-image-tokyo-plus.webp")
    og.save(og_dst, "WEBP", quality=85, method=6)
    print(f"OK OG image: og-image-tokyo-plus.webp ({os.path.getsize(og_dst)//1024} KB)")


if __name__ == "__main__":
    main()
