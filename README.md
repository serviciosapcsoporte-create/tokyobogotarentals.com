# Tokyo Plus Bogotá — tokyobogotarentals.com

Sitio web y pipeline SEO del cliente **Tokyo Plus Bogotá** (apartamentos amoblados en Chicó Norte).

## Estructura

- `tokyo-plus-site/` — landing principal (`/`) + 9 subpáginas operativas + 6 landings SEO.
  Stack: React 19 + Vite 6 + TypeScript + CSS propio (sin dependencias de animación).
- `pipeline/` — scripts, auditorías e informes del análisis de keywords y rendimiento.

## Rutas publicadas

`/` · `/apartamentos/` · `/co-working/` · `/desayunos/` · `/instructivos/` · `/transporte/` ·
`/aseos/` · `/lava-y-seca/` · `/politicas/` · `/propietarios/` · 6 landings por keyword (ver `sitemap.xml`).

## Desarrollo

```powershell
cd tokyo-plus-site
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
```

Las subpáginas son HTML estático en `public/<ruta>/index.html` y usan `public/css/site.css`.
Regenerarlas con los scripts de `pipeline/`: `12_generar_landings.py` y `14_generar_subpaginas.py`.

## SEO

Canonical, Open Graph, JSON-LD (`ApartmentComplex`, `ItemList`/`Apartment`, `WebSite`, `WebPage`, `FAQPage`),
`robots.txt`, `sitemap.xml` (16 URLs) y `llms.txt` apuntan a `https://tokyobogotarentals.com/`.

## Privacidad

Repositorio público: no contiene tokens, credenciales, ZIPs de fotografías del cliente ni Excel con
estrategia comercial. Las fuentes de datos sensibles quedan fuera del repo.
