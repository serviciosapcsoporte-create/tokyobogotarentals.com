# Estudio SEO on-page · Tokyo Plus Bogotá

**Dominio:** https://tokyobogotarentals.com · **Fecha:** 2026-11-29 · **Skill:** web-seo

## Resultado

**32/32 checks OK.** CSS 20.9 kB · JS 248.0 kB · fuentes autoalojadas.

| Check | Estado | Detalle |
|---|---|---|
| robots.txt publicado | OK | 76 bytes, Sitemap declarado |
| sitemap.xml publicado | OK | 2630 bytes, 16 URL |
| llms.txt publicado | OK | 2866 bytes |
| Title 50-60 chars + keyword | OK | 57 chars: Apartamentos amoblados en Bogotá | Tokyo Plus Chicó Norte |
| Description 150-160 chars | OK | 159 chars |
| Canonical al dominio nuevo | OK | https://tokyobogotarentals.com/ |
| Open Graph completo | OK | title=sí; description=sí; image=sí; url=sí; type=sí |
| OG image 1200x630 | OK | https://tokyobogotarentals.com/images/og-image-tokyo-plus.webp |
| JSON-LD válido y rico | OK | 1 bloque(s): ApartmentComplex, LocalBusiness, WebSite, WebPage, ItemList, FAQPage |
| Schema de apartamentos | OK | 4 unidades en ItemList sin m² ni precios inventados |
| Sin ancla legal muerta | OK | footer usa /politicas/ |
| Enlazado interno SEO en footer | OK | 6 enlaces a landings desde el footer |
| H1 único en HTML crítico | OK | 1 H1 |
| Alt en hero prerenderizado | OK | alt descriptivo presente |
| Fuentes autoalojadas | OK | sin stylesheet de Google; 2 woff2 preload |
| Sin enlaces al sitio anterior | OK | 0 referencias en HTML y App.tsx |
| Enlaces externos con rel | OK | 5 enlaces protegidos |
| Landing /apartamentos/ | OK | title 51, desc 156, 1 H1, canonical sí, twitter=sí, og:alt=sí |
| Landing /co-working/ | OK | title 53, desc 156, 1 H1, canonical sí, twitter=sí, og:alt=sí |
| Landing /desayunos/ | OK | title 53, desc 151, 1 H1, canonical sí, twitter=sí, og:alt=sí |
| Landing /instructivos/ | OK | title 51, desc 156, 1 H1, canonical sí, twitter=sí, og:alt=sí |
| Landing /transporte/ | OK | title 54, desc 156, 1 H1, canonical sí, twitter=sí, og:alt=sí |
| Landing /aseos/ | OK | title 51, desc 152, 1 H1, canonical sí, twitter=sí, og:alt=sí |
| Landing /lava-y-seca/ | OK | title 54, desc 160, 1 H1, canonical sí, twitter=sí, og:alt=sí |
| Landing /politicas/ | OK | title 56, desc 159, 1 H1, canonical sí, twitter=sí, og:alt=sí |
| Landing /propietarios/ | OK | title 55, desc 150, 1 H1, canonical sí, twitter=sí, og:alt=sí |
| Landing /apartahotel-bogota/ | OK | title 53, desc 153, 1 H1, canonical sí, twitter=sí, og:alt=sí |
| Landing /hotel-boutique-bogota/ | OK | title 53, desc 160, 1 H1, canonical sí, twitter=sí, og:alt=sí |
| Landing /apartamentos-por-dias-bogota/ | OK | title 56, desc 155, 1 H1, canonical sí, twitter=sí, og:alt=sí |
| Landing /apartamentos-turisticos-bogota/ | OK | title 58, desc 156, 1 H1, canonical sí, twitter=sí, og:alt=sí |
| Landing /apartamentos-amoblados-bogota-por-meses/ | OK | title 55, desc 157, 1 H1, canonical sí, twitter=sí, og:alt=sí |
| Landing /apartamentos-chico-norte/ | OK | title 50, desc 156, 1 H1, canonical sí, twitter=sí, og:alt=sí |

## Core Web Vitals (laboratorio, móvil 390 px)

| Escenario | FCP | LCP | CLS |
|---|---|---|---|
| Sin throttle (servidor local) | 2,10 s | 2,10 s | 0 |
| 1,6 Mbps + CPU 4x | 2,43 s | 6,38 s | 0 |

> El FCP bajó de 7,26 s a 2,43 s al autoalojar fuentes y prerenderizar el hero. El LCP bajo red lenta sigue alto porque React sustituye el hero prerenderizado; para bajarlo de 2,5 s en producción haría falta SSR/hidratación o una imagen móvil más ligera. Medir con Search Console / CrUX antes de darlo por bueno.

## Keywords trabajadas

- Principal: **apartamentos amoblados en Bogotá** (~1.900/mes estimado, única con demanda verificada de las 30 originales).
- Secundarias con demanda: apartahotel Bogotá, hotel boutique Bogotá, apartamentos por días Bogotá, apartamentos turísticos Bogotá, apartamentos amoblados Bogotá norte, apartamentos Chicó Norte.
- Guías locales: instructivos de lavadora y estufa de inducción, desayunos, transporte, aseo, lava y seca, parqueadero.

## Archivos y cambios

- `public/robots.txt`, `public/sitemap.xml` (16 URLs), `public/llms.txt` (nuevos).
- 9 subpáginas operativas generadas por `14_generar_subpaginas.py`: `/apartamentos/`, `/co-working/`, `/desayunos/`, `/instructivos/`, `/transporte/`, `/aseos/`, `/lava-y-seca/`, `/politicas/`, `/propietarios/`.
- 6 landings SEO generadas por `12_generar_landings.py` (keyword): ver sitemap.
- `index.html`: meta OG completa + OG image 1200×630, JSON-LD `ApartmentComplex` + `LocalBusiness` + `WebSite` + `WebPage` + `ItemList` con 4 `Apartment` + `FAQPage`, preload de fuentes, hero crítico prerenderizado.
- `src/styles.css`: `@font-face` locales (DM Sans, Manrope), paleta `#2F2E2E` / `#dc2626` / `#F1F0EF`.
- `src/App.tsx`: títulos ES/EN de 50–60 caracteres, `og:title`/`og:description`/`og:locale` por idioma.
- `pipeline/10_preparar_fuentes.py` y `pipeline/09_preparar_hero_panoramico.py`: reproducen fuentes e imágenes.

## Pendiente

1. Verificar el dominio en Search Console y enviar el sitemap.
2. Verificar indexes y posiciones de las 6 landings en Search Console (ya publicadas y en el sitemap).
3. Obtener rating y reseñas reales autorizadas antes de añadir `Review`/`AggregateRating`.
4. Definir m², tarifas y dirección exacta para enriquecer el schema.
5. Migrados los enlaces operativos al dominio nuevo: las 9 rutas existen y el footer apunta a `/politicas/` y a las 6 landings.
