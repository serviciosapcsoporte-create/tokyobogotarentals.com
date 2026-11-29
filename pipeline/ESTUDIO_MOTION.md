# Estudio de movimiento · Tokyo Plus Bogotá

> Proyecto web (Vite/React), **no Expo**. No se instalaron Reanimated ni Gesture Handler:  sus APIs no existen en el navegador. Se aplicó el **criterio** de animate-expo (gate → propósito →  propiedades baratas → duración → reduced motion → touch targets) al CSS real.

## Gate (paso 1)

- **Rechazado:** animar la navegación, el scroll, el formulario de reserva y la entrada del hero. Son interacciones de alta frecuencia o above-the-fold: platform default / nada.
- **Rechazado:** slide entre secciones y animaciones de entrada al hacer scroll (100+/día y sin propósito).
- **Aceptado:** feedback de pulsación en botones (tens/día) y realce hover en tarjetas sólo con puntero real.

## Propósito (paso 2)

**feedback** en botones y **state indication** discreta en tarjetas. No se usa delight: no hay momento raro que lo justifique.

## Ingredientes

- Propiedades: `transform` y `opacity` (más `background-color`/`border-color`). Ninguna animación de `width`, `height`, `margin`, `flex` ni posición.
- Press: `scale(0.97)` en 140 ms, sin `scale(0)`. Hover: `translateY(-2px)` / `scale(1.04)`, 140–180 ms, detrás de `@media (hover: hover) and (pointer: fine)`.
- Curvas: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` para transforms; `ease` para color/borde. Sin `--ease` aproximado ni `--ease-in-out` sin uso.
- Hover detrás de `@media (hover: hover) and (pointer: fine)`; el press `:active` queda fuera para que funcione en táctil.
- Sin haptics: la web no tiene API fiable ni el proyecto es nativo.

## Vocabulario (glosario `animation-vocabulary`)

**Press / Tap feedback** — A subtle scale-down when an element is clicked, so it feels physical. Es el `scale(0.97)` de `.btn:active`.

**Hover effect** — Visual change when the cursor moves over an element. Es el lift de tarjetas y el zoom de imágenes, limitado a puntero fino.

**Ease-out** — Starts fast, ends slow. The default for most UI and anything responding to the user. Curva `--ease-out` en transforms; `ease` en color/borde.

**Hardware acceleration** — Animating transform and opacity lets the GPU keep motion smooth. Por eso no se anima `width`, `height`, `margin` ni posición.

**Reduced motion** — Respecting the user's prefers-reduced-motion setting by toning down or removing motion. Se conservan color/opacidad y se quitan transforms.

**Frequency of use** — The more often a user sees an animation, the shorter and subtler it should be. Justifica 140 ms en el botón y la negativa a animar nav/scroll.

Rechazados con su nombre exacto:

- **Scroll reveal** — Elements fade or slide into place as they enter the viewport. No aplica: el hero está above-the-fold y el scroll es 100+/día.
- **Stagger** — Animate several items one after another with a small delay between each, creating a cascade. No aplica: las tarjetas no entran, sólo cambian en hover.
- **Pop in** — Element appears with a slight overshoot, like it bounces into place. No aplica: ningún elemento aparece con rebote.
- **Page transition** — An animation that plays when navigating from one page or route to another. No aplica: las 6 landings son HTML estático, sin ruta SPA.

## Resultado

**20/20 checks OK.**

| Check | Estado | Detalle |
|---|---|---|
| Curva exacta del skill | OK | token único, sin valores inventados |
| Tracking por tamaño | OK | títulos negativos, h3 neutro |
| Optical sizing | OK | tipografía adaptada al tamaño |
| Borde de header difuminado | OK | sin divisor duro bajo la barra fija |
| Transparencia reducida | OK | materiales sólidos sin blur |
| Contraste reforzado | OK | bordes definidos en superficies |
| Sin token --ease heredado | OK | usa --ease-out en transforms |
| Hover con puntero fino | OK | evita hover falso en táctil |
| Sin transition: all | OK | propiedades nombradas una a una |
| Sin animación de layout | OK | 0 reglas con width/height/margin/flex |
| Sin scale(0) | OK | las entradas empiezan en 0.97 + opacidad cuando aplica |
| Sin ease-in | OK | curvas de salida/entrada suaves |
| Press feedback 140ms | OK | 0.14s, 0.14s, 0.14s, 0.14s |
| Hover sólo con puntero | OK | 5 hovers con transform, 0 fuera del media query |
| Tarjetas <=220ms | OK | 0.18s, 0.18s |
| WhatsApp flotante 140ms | OK | 0.14s |
| Touch targets >=44px | OK | {"menuToggle": 44, "langButton": 44, "navLink": 47, "guestLink": 53, "heroBtn": 48, "floatingWA": 50} |
| Sin overflow horizontal | OK | scrollWidth == innerWidth a 390px |
| Reduced motion conserva color/opacidad | OK | background-color, color, border-color, opacity |
| Reduced motion sin scroll suave | OK | auto |

## A revisar en dispositivo real

El laboratorio confirma tamaños y tiempos, pero **no** puede juzgar sensación: probar el botón `Ver disponibilidad` en un Android de gama baja, soltar el dedo fuera del botón (el scale debe volver sin quedarse fijo), y activar 'Reducir movimiento' en el sistema (debe conservar el cambio de color y quitar el desplazamiento).

## Archivos

- `src/styles.css`: transiciones 140–180 ms, `@media (hover: hover)`, `.btn:active` y bloque `prefers-reduced-motion`.
- `pipeline/13_motion_runtime.js` y `13_validar_motion.py`: miden y regeneran este informe.
- `pipeline/motion_runtime.json` y `estudio_motion.json`: mediciones crudas y checks.
