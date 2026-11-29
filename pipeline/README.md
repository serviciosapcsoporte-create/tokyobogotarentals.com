# Pipeline SEO · APC-008 Tokyo Plus Bogotá

**Skill principal del proyecto: `web-seo`.** El negocio se gana en búsqueda orgánica: keywords,
canonical/OG/schema, 6 landings indexables, sitemap y llms. Los demás skills son de soporte:
`apple-design` (craft: respuesta inmediata, materiales translúcidos, tipografía y reduced motion),
`animate` (feedback de pulsación/hover) y `animation-vocabulary` (nomenclatura exacta).
`astryx` y `animate-expo` ya no aplican: el stack es React + CSS y no es Expo.

Análisis de keywords y generación del Excel de trabajo para `www.tokyoplusbogota.com`. La web nueva ya
apunta al dominio oficial `https://tokyobogotarentals.com`.

## Benchmark de diseño web

El análisis de estética, distribución y recomendaciones para la página del cliente está en
[`benchmark_estetica_web.md`](benchmark_estetica_web.md). Incluye hallazgos de los referentes,
diagnóstico de Tokyo Plus, estructura sugerida, dirección visual, prioridades y métricas recomendadas.

## Qué produce

`CAPCOMstudio_Keywords_Tokio_Analisis.xlsx` (en la carpeta del cliente) con 7 hojas:

| Hoja | Contenido |
|---|---|
| Resumen | KPIs, hallazgos y qué hacer primero |
| Keywords Airbnb | Las 30 frases originales + volumen, dificultad, competidor #1, top 3, posición actual, tiempo para posicionar, prioridad, veredicto y acción |
| Competidores | Quién rankea de verdad en Bogotá + benchmarks que entregó el cliente |
| Keywords recomendadas | 21 keywords con demanda real (autocompletado) y la página que debería cubrirlas |
| Plan 90 dias | Fases de ejecución con entregables |
| Metodologia | Cómo se calculó cada columna y sus límites |
| Sitio nuevo | 18 checks sobre la muestra web + cobertura de las 12 keywords del plan |

## Orden de ejecución

```powershell
$py = "C:\Users\pc\AppData\Local\Python\bin\python.exe"

# 0. Opcional e idempotente: extrae y optimiza las 58 fotos reales del ZIP
#    a tokyo-plus-site\public\images (hero/, apartamentos/, amenities/, entorno/)
$py 08_preparar_imagenes.py

# 0b. Opcional e idempotente: recorta el Hero panorámico 16:9 desde el ZIP
$py 09_preparar_hero_panoramico.py

# 0c. Opcional: autoaloja fuentes y genera el OG image
$py 10_preparar_fuentes.py
$py 09_preparar_hero_panoramico.py

# 0d. Opcional: regenera las 6 landings ES por keyword
$py 12_generar_landings.py

# 0e. Opcional: regenera las 9 subpáginas operativas
$py 14_generar_subpaginas.py

# 1. Lee el Excel original y extrae las keywords
$py 01_extraer_keywords.py

# 2. SERPs reales de Google (CO, español). 3 pasadas para consenso.
#    Guarda progreso: si Google bloquea, se vuelve a lanzar y continúa.
node serp_colector.js keywords_input.json serp_p1.json
node serp_colector.js keywords_input.json serp_p2.json
node serp_colector.js keywords_input.json serp_p3.json

# 3. Interés relativo en Google Trends (opcional, suele dar 429)
$py 02_trends.py

# 4. Cruce con Bing (segunda fuente independiente)
$py 04_bing.py

# 5. Prueba de demanda real con autocompletado + descubrimiento de keywords
$py 05_autocomplete.py
$py 05b_demanda_prefijo.py

# 6. Auditoría técnica del sitio del cliente
$py 03_auditoria_sitio.py

# 7. Auditoría técnica del sitio del cliente (Wix en vivo)
$py 03_auditoria_sitio.py

# 8. Compila la muestra web nueva y la audita contra el plan (DOM + capturas)
pushd ..\tokyo-plus-site
call npm run build
popd
node auditar_sitio.js http://127.0.0.1:4321/ sitio_nuevo_audit.json capturas

# 9. Construye el Excel final y agrega la hoja "Sitio nuevo"
$py 06_analisis_excel.py
$py 07_auditar_sitio_nuevo.py
```

El `EJECUTAR_TODO.cmd` hace lo mismo y además levanta/cierra el servidor estático en el paso 8.

## Cómo funciona cada pieza

**`serp_colector.js`** — Puppeteer (instalado en `C:\Users\pc\node_modules`). Geolocaliza en Bogotá,
locale es-CO, `gl=co&hl=es`. Extrae top 10 orgánico (dominio desde `<cite>`, con validación de TLD para
no colar textos como "Más de 4,2 K visitas"). Escribe progreso tras cada keyword y reanuda solo.

**`05b_demanda_prefijo.py`** — Google siempre devuelve la propia consulta como sugerencia, así que
preguntar por la keyword completa no prueba nada. Se consulta el prefijo (sin la última palabra) y se
verifica si Google completa con la keyword. Es el test que revela que 29 de 30 frases no las busca nadie.

**`06_analisis_excel.py`** — Agrega consenso de pasadas, calcula dificultad por composición del top 10
(peso 10 OTAs, 8 portales CO, 5 redes/directorios, 2 sitios locales) y estima el tiempo de posicionamiento
con un modelo documentado en la hoja Metodologia.

**`auditar_sitio.js`** — Puppeteer sobre la muestra ya renderizada (es una SPA: el HTML crudo no sirve).
Recorre la página para cargar imágenes `lazy`, mide título, descripción, H1/H2, palabras (incluye lo que
está dentro de `<details>` cerrados, que sí se indexa), JSON-LD, imágenes rotas/sin alt, enlaces
placeholder, errores de consola y cobertura de las 12 keywords del plan. Deja 4 PNG en `capturas/`.

**`07_auditar_sitio_nuevo.py`** — Convierte ese JSON en 18 checks con severidad y agrega/actualiza la
hoja "Sitio nuevo" del Excel (incluye "Sin enlaces al sitio anterior" y "Guías locales").

### Estado de la muestra web (`..\tokyo-plus-site`)

Rediseño completo de la home bajo `https://tokyobogotarentals.com`:

- **Stack:** React 19 + Vite 6 + TypeScript strict + CSS propio. Se retiró Astryx: sus hojas
  inyectadas ponían el texto en blanco sobre fondo claro y cargaban 630 kB de CSS.
- **Rendimiento:** CSS 15,6 kB (3,7 kB gzip) · JS 254,6 kB (78,9 kB gzip) · build 1,5 s · sin warnings.
  Imagen hero con `fetchpriority="high"`; el resto con `loading="lazy"` y dimensiones fijas.
- **Paleta del sitio oficial:** `#2F2E2E` primario, `#dc2626` acento (rojo corporativo solicitado;
  el HEX detectado en el Wix original era `#DF3336`), `#9C2426` hover, `#F1F0EF` fondo,
  `#FFFFFF` superficie. Expuesta en variables `--color-primary`, `--color-secondary`,
  `--color-accent`, `--color-bg`, `--color-surface`, `--color-text`.
- **Contenido:** `src/content.ts` con copia ES/EN (verificado: al cambiar a EN cambian `lang`, H1,
  title y meta description). Nav de 5 ítems + CTA; 8 secciones + FAQ; guía del huésped fuera del menú.
- **Fotos:** 58 imágenes reales del ZIP, renombradas para SEO y convertidas a WebP
  (`public/images/**`, 4,81 MB). Script reproducible: `08_preparar_imagenes.py` + `manifest.json`.
  El Hero usa un recorte 16:9 de la **foto 21** de `Areas comunes`
  (`09_preparar_hero_panoramico.py`, 1920×1080, 147 KB; también genera la foto 20 como alternativa,
  148 KB) con `fetchpriority="high"`, `loading="eager"` y `object-position` configurable
  (`--hero-position`, por defecto `center 45%`). Tarjeta blanca translúcida (0.86 + blur 10px)
  con texto y CTA encima.
- **SEO:** h1 único, 9 h2, `ApartmentComplex` + `FAQPage` en un `@graph` JSON-LD, canonical/OG al
  dominio nuevo, 16 imágenes con alt descriptivo.
- **Prueba social:** no hay reseñas reales en ninguna fuente, así que **no se inventaron** calificación
  ni testimonios; hay enlace verificable a las valoraciones de Airbnb y nota para publicar reseñas
  cuando el cliente autorice texto y origen.
- **Resultado:** **18/18 checks OK, 12/12 keywords, 1.350 palabras, 0 errores de consola**.
- **Centro de guías locales** (`#guias-locales`): seis bloques didácticos con H3 por servicio, H4/H5
  por guía y pasos numerados (idea tomada solo de los instructivos de lavadora/estufa del sitio
  anterior). Cero enlaces a `tokyoplusbogota.com`; las seis anclas vuelven a `#apartamentos`.
  La generación de imágenes IA falló por saldo insuficiente, así que se usaron **fotos reales del ZIP**,
  únicas por sección, con alt SEO. Capturas: `capturas\hub-desktop.png` y `hub-mobile.png`.
- **Enlaces externos permitidos:** WhatsApp y Airbnb, ambos verificados (HTTP 200) con
  `rel="noopener noreferrer"`; no se conservan videos de terceros.
- **Pendiente del cliente:** m², tarifas y rating reales; migrar los enlaces operativos
  (`/instructivos`, `/desayunos`, `/transporte`, `/aseos`, `/lava-y-seca`, `/copia-de-parqueadero`,
  `/areapropietarios`, `/politicas`) al dominio nuevo cuando esas páginas existan.

- **Sitemap:** 16 URLs (home + 9 subpáginas operativas + 6 landings SEO).
- **Arquitectura:** la home (`/`) queda ligera (hero, amenidades, apartamentos, ubicación,
  prueba social y banda compacta de 7 guías); el detalle operativo vive en rutas propias:
  `/apartamentos/`, `/co-working/`, `/desayunos/`, `/instructivos/`, `/transporte/`,
  `/aseos/`, `/lava-y-seca/`, `/politicas/`, `/propietarios/`.
- **Menú:** Apartamentos · Co-working · Guías del Huésped (desplegable) · Propietarios · Reservar.

## Estudio SEO on-page

`ESTUDIO_SEO_ONPAGE.md` y `estudio_seo.json` (en esta carpeta) registran el análisis completo:
32/32 checks (incluye las 9 subpáginas y las 6 landings), keywords, Core Web Vitals de laboratorio, archivos
cambiados y pendientes.
Se regeneran con `python 11_estudio_seo.py` después de cada build.

## Estudio de movimiento

`ESTUDIO_MOTION.md` / `estudio_motion.json` aplican el criterio de `animate-expo` a esta web
(no Expo): gate, propósito, transform/opacity, 140–180 ms, hover sólo con puntero, reduced motion
y touch targets ≥44 px. 11/11 checks. Regenerar con `python 13_validar_motion.py`.

## Variables de entorno útiles

- `SERP_GL` (default `co`), `SERP_HL` (default `es`), `SERP_DELAY` (ms entre consultas, default 2600)
- `SERP_MAX_FAILS` (bloqueos antes de detenerse, default 8)

## Limitaciones conocidas

- Google limita la automatización (429 / "unusual traffic") tras ~30-40 consultas seguidas. Por eso el
  colector es reanudable y el análisis usa consenso de pasadas en vez de una sola foto.
- El volumen es **estimación calibrada** (ancla: `apartamentos amoblados bogota` = 1.900/mes CO), no
  Keyword Planner. Para números exactos hace falta Google Ads API, Semrush, Ahrefs o DataForSEO: el script
  `06_analisis_excel.py` solo necesita cambiar la función `volumen()` por la llamada a la API.
- Google Trends da 429 casi permanente desde esta IP; el script lo maneja pero puede no completar.

## Re-ejecutar en el futuro

Mismo comando, misma carpeta. Si el cliente cambia de dominio o de mercado, ajustar `CLIENT` y `ANCHOR_VOL`
al inicio de `06_analisis_excel.py`.
