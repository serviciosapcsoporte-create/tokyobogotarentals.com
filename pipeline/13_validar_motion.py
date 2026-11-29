"""APC-008 · Estudio de movimiento (criterio animate-expo adaptado a web).

Ejecuta la medición en navegador (13_motion_runtime.js) y escribe:
  pipeline/motion_runtime.json
  pipeline/ESTUDIO_MOTION.md
  pipeline/estudio_motion.json

Uso: python 13_validar_motion.py
"""
import json
import os
import re
import subprocess
import sys

sys.stdout.reconfigure(encoding="utf-8")

BASE = r"D:\APC Redes\Servicios APC\mes\2026\Noviembre\Clientes\APC-008"
PIPE = os.path.join(BASE, "pipeline")
CSS = open(os.path.join(BASE, "tokyo-plus-site", "src", "styles.css"), encoding="utf-8").read()


def check(nombre, ok, detalle):
    return {"check": nombre, "estado": "OK" if ok else "FALLA", "detalle": detalle}


def main():
    subprocess.run(["node", os.path.join(PIPE, "13_motion_runtime.js")], cwd=PIPE, check=True, capture_output=True)
    rt = json.load(open(os.path.join(PIPE, "motion_runtime.json"), encoding="utf-8"))
    n, r = rt["normal"], rt["reducido"]

    prohibidas = re.findall(r"transition[^;]*(?:width|height|margin|padding|\bflex\b|top|left|gap)[^;]*;", CSS)
    scale0 = "scale(0)" in CSS
    ease_in = bool(re.search(r"ease-in\b(?!-out)", CSS))
    hover_idx = CSS.find("@media (hover: hover)")
    hovers_transform = [m.start() for m in re.finditer(r":hover[^{]*\{[^}]*transform", CSS)]
    hovers_fuera = [i for i in hovers_transform if i < hover_idx]

    checks = [
        check("Curva exacta del skill", "--ease-out: cubic-bezier(0.23, 1, 0.32, 1);" in CSS and "--ease-in-out" not in CSS, "token único, sin valores inventados"),
        check("Tracking por tamaño", "h1, h2 { letter-spacing: -0.045em" in CSS and "h3 { letter-spacing: 0" in CSS, "títulos negativos, h3 neutro"),
        check("Optical sizing", "font-optical-sizing: auto" in CSS, "tipografía adaptada al tamaño"),
        check("Borde de header difuminado", ".site-header::after" in CSS and "linear-gradient" in CSS, "sin divisor duro bajo la barra fija"),
        check("Transparencia reducida", "@media (prefers-reduced-transparency: reduce)" in CSS, "materiales sólidos sin blur"),
        check("Contraste reforzado", "@media (prefers-contrast: more)" in CSS, "bordes definidos en superficies"),
        check("Sin token --ease heredado", "--ease:" not in CSS and "var(--ease)" not in CSS, "usa --ease-out en transforms"),
        check("Hover con puntero fino", "@media (hover: hover) and (pointer: fine)" in CSS, "evita hover falso en táctil"),
        check("Sin transition: all", not re.search(r"transition:\s*all", CSS), "propiedades nombradas una a una"),
        check("Sin animación de layout", not prohibidas, f"{len(prohibidas)} reglas con width/height/margin/flex"),
        check("Sin scale(0)", not scale0, "las entradas empiezan en 0.97 + opacidad cuando aplica"),
        check("Sin ease-in", not ease_in, "curvas de salida/entrada suaves"),
        check("Press feedback 140ms", ".btn:active { transform: scale(0.97); }" in CSS and "0.14s" in n["transicion"]["btn"], n["transicion"]["btn"]),
        check("Hover sólo con puntero", hover_idx > 0 and not hovers_fuera, f"{len(hovers_transform)} hovers con transform, {len(hovers_fuera)} fuera del media query"),
        check("Tarjetas <=220ms", "0.18s" in n["transicion"]["amenity"], n["transicion"]["amenity"]),
        check("WhatsApp flotante 140ms", "0.14s" in n["transicion"]["wa"], n["transicion"]["wa"]),
        check("Touch targets >=44px", all(v is None or v >= 44 for v in n["touch"].values()), json.dumps(n["touch"], ensure_ascii=False)),
        check("Sin overflow horizontal", not n["overflowX"], "scrollWidth == innerWidth a 390px"),
        check("Reduced motion conserva color/opacidad", "transform" not in r["propiedad"] and "opacity" in r["propiedad"], r["propiedad"]),
        check("Reduced motion sin scroll suave", r["scroll"] == "auto", r["scroll"]),
    ]

    resultado = {
        "plataforma": "web (Vite/React) — animate-expo aplicado como criterio, no como API",
        "checks": checks,
        "runtime": rt,
        "resumen": {"ok": sum(c["estado"] == "OK" for c in checks), "total": len(checks)},
    }
    json.dump(resultado, open(os.path.join(PIPE, "estudio_motion.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=2)

    lineas = [
        "# Estudio de movimiento · Tokyo Plus Bogotá",
        "",
        "> Proyecto web (Vite/React), **no Expo**. No se instalaron Reanimated ni Gesture Handler: "
        " sus APIs no existen en el navegador. Se aplicó el **criterio** de animate-expo (gate → propósito → "
        " propiedades baratas → duración → reduced motion → touch targets) al CSS real.",
        "",
        "## Gate (paso 1)",
        "",
        "- **Rechazado:** animar la navegación, el scroll, el formulario de reserva y la entrada del hero. "
        "Son interacciones de alta frecuencia o above-the-fold: platform default / nada.",
        "- **Rechazado:** slide entre secciones y animaciones de entrada al hacer scroll (100+/día y sin propósito).",
        "- **Aceptado:** feedback de pulsación en botones (tens/día) y realce hover en tarjetas sólo con puntero real.",
        "",
        "## Propósito (paso 2)",
        "",
        "**feedback** en botones y **state indication** discreta en tarjetas. No se usa delight: no hay momento raro que lo justifique.",
        "",
        "## Ingredientes",
        "",
        "- Propiedades: `transform` y `opacity` (más `background-color`/`border-color`). Ninguna animación de `width`, `height`, `margin`, `flex` ni posición.",
        "- Press: `scale(0.97)` en 140 ms, sin `scale(0)`. Hover: `translateY(-2px)` / `scale(1.04)`, 140–180 ms, detrás de `@media (hover: hover) and (pointer: fine)`.",
        "- Curvas: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` para transforms; `ease` para color/borde. "
        "Sin `--ease` aproximado ni `--ease-in-out` sin uso.",
        "- Hover detrás de `@media (hover: hover) and (pointer: fine)`; el press `:active` queda fuera para que funcione en táctil.",
        "- Sin haptics: la web no tiene API fiable ni el proyecto es nativo.",
        "",
        "## Vocabulario (glosario `animation-vocabulary`)",
        "",
        "**Press / Tap feedback** — A subtle scale-down when an element is clicked, so it feels physical. "
        "Es el `scale(0.97)` de `.btn:active`.",
        "",
        "**Hover effect** — Visual change when the cursor moves over an element. "
        "Es el lift de tarjetas y el zoom de imágenes, limitado a puntero fino.",
        "",
        "**Ease-out** — Starts fast, ends slow. The default for most UI and anything responding to the user. "
        "Curva `--ease-out` en transforms; `ease` en color/borde.",
        "",
        "**Hardware acceleration** — Animating transform and opacity lets the GPU keep motion smooth. "
        "Por eso no se anima `width`, `height`, `margin` ni posición.",
        "",
        "**Reduced motion** — Respecting the user's prefers-reduced-motion setting by toning down or removing motion. "
        "Se conservan color/opacidad y se quitan transforms.",
        "",
        "**Frequency of use** — The more often a user sees an animation, the shorter and subtler it should be. "
        "Justifica 140 ms en el botón y la negativa a animar nav/scroll.",
        "",
        "Rechazados con su nombre exacto:",
        "",
        "- **Scroll reveal** — Elements fade or slide into place as they enter the viewport. No aplica: el hero está above-the-fold y el scroll es 100+/día.",
        "- **Stagger** — Animate several items one after another with a small delay between each, creating a cascade. No aplica: las tarjetas no entran, sólo cambian en hover.",
        "- **Pop in** — Element appears with a slight overshoot, like it bounces into place. No aplica: ningún elemento aparece con rebote.",
        "- **Page transition** — An animation that plays when navigating from one page or route to another. No aplica: las 6 landings son HTML estático, sin ruta SPA.",
        "",
        "## Resultado",
        "",
        f"**{resultado['resumen']['ok']}/{resultado['resumen']['total']} checks OK.**",
        "",
        "| Check | Estado | Detalle |",
        "|---|---|---|",
    ]
    for c in checks:
        lineas.append(f"| {c['check']} | {c['estado']} | {c['detalle']} |")
    lineas += [
        "",
        "## A revisar en dispositivo real",
        "",
        "El laboratorio confirma tamaños y tiempos, pero **no** puede juzgar sensación: probar el botón `Ver disponibilidad` "
        "en un Android de gama baja, soltar el dedo fuera del botón (el scale debe volver sin quedarse fijo), "
        "y activar 'Reducir movimiento' en el sistema (debe conservar el cambio de color y quitar el desplazamiento).",
        "",
        "## Archivos",
        "",
        "- `src/styles.css`: transiciones 140–180 ms, `@media (hover: hover)`, `.btn:active` y bloque `prefers-reduced-motion`.",
        "- `pipeline/13_motion_runtime.js` y `13_validar_motion.py`: miden y regeneran este informe.",
        "- `pipeline/motion_runtime.json` y `estudio_motion.json`: mediciones crudas y checks.",
    ]
    open(os.path.join(PIPE, "ESTUDIO_MOTION.md"), "w", encoding="utf-8").write("\n".join(lineas) + "\n")
    print(f"OK: {resultado['resumen']['ok']}/{resultado['resumen']['total']} checks -> ESTUDIO_MOTION.md")


if __name__ == "__main__":
    main()
