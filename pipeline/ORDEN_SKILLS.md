# Orden de ejecución de skills · Tokyo Plus Bogotá

Fecha: 2026-11-29. Orden definido por el criterio CEO: **web-seo → apple-design → animate → animation-vocabulary**.

## 1. `web-seo` (principal)

- Revisado `ESTUDIO_SEO_ONPAGE.md`: 20/20 checks.
- Cerrado el hueco detectado en las 6 landings: añadidos `twitter:card` y `og:image:alt`.
- `11_estudio_seo.py` ahora valida esos dos tags por landing.
- Resultado: **20/20**; 7 URLs en sitemap; canonical/OG/schema al dominio nuevo.

## 2. `apple-design`

- Tipografía por tamaño: tracking negativo en h1/h2, neutro en h3; `line-height` 1.06 en títulos y 1.35 en h3; `font-optical-sizing: auto`. Elaborado en `src/styles.css` y copiado a `public/css/site.css`.
- Barra fija: sustituido el divisor duro de 1 px por un degradado de borde (`::after`), sin separación brusca al hacer scroll.
- Accesibilidad de materiales: `@media (prefers-reduced-transparency: reduce)` vuelve sólidos header y tarjeta; `@media (prefers-contrast: more)` refuerza bordes de superficies flotantes.
- Sin cambios de movimiento: se mantiene el principio de *Purpose* (decidir qué no construir).

## 3. `animate`

- Sin animación nueva: el gate sigue rechazando nav, scroll, formulario y entrada del hero.
- Ingredientes intactos: `transform`/`opacity` + color, `--ease-out` exacto, 140/180/220 ms, hover con `(hover: hover) and (pointer: fine)`, reduced motion sin transforms.
- `13_validar_motion.py` ampliado con los checks de apple-design. Resultado: **20/20**.

## 4. `animation-vocabulary`

- `ESTUDIO_MOTION.md` incluye la sección «Vocabulario» con los términos exactos del glosario:
  *Press / Tap feedback*, *Hover effect*, *Ease-out*, *Hardware acceleration*, *Reduced motion*,
  *Frequency of use*, y los rechazados *Scroll reveal*, *Stagger*, *Pop in*, *Page transition*.
- No se inventaron términos nuevos.

## Reorganización posterior (29/11/2026)

Home aligerada a 6 secciones; el detalle operativo se movió a 9 subpáginas propias y el menú quedó en
4 ítems + Reservar + desplegable de guías. Regenerable con `14_generar_subpaginas.py`.
Estado: SEO 32/32 · Movimiento 20/20 · Web 18/18 · Keywords 12/12 · 15 rutas verificadas.

## Estado final

- SEO: 20/20 · Movimiento: 20/20 · Web: 18/18 · Keywords: 12/12.
- Un solo H1, 0 imágenes rotas, 0 errores de consola.
- Regenerable con: `12_generar_landings.py`, `11_estudio_seo.py`, `13_validar_motion.py`, `07_auditar_sitio_nuevo.py`.
