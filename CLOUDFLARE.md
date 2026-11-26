# Despliegue de Algebrag en Cloudflare

Este repositorio (`https://github.com/scavro/Algebrag.git`) está preparado para funcionar directamente tanto en **Cloudflare Workers Static Assets** como en **Cloudflare Pages** sin tocar código.

---

## Opción A · Cloudflare Workers & Pages (Workers Builds — recomendado)

Si en Cloudflare eliges **Workers & Pages → Create → Import a repository (`scavro/Algebrag`)**:

| Campo en Cloudflare | Valor |
|---|---|
| **Project / Worker name** | `algebrag` (coincide con `"name": "algebrag"` en `wrangler.jsonc`) |
| **Production branch** | `main` |
| **Build command** | `npm run build` |
| **Deploy command** | `npx wrangler deploy` |

`wrangler.jsonc` ya apunta automáticamente a `./dist` como directorio de archivos estáticos gratuitos de Cloudflare.

---

## Opción B · Cloudflare Pages clásico

Si conectas el repositorio en **Cloudflare Pages**:

| Campo en Cloudflare Pages | Valor |
|---|---|
| **Framework preset** | `Vite` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |

El archivo `wrangler.jsonc` ya configura `"not_found_handling": "single-page-application"` para el enrutamiento SPA nativo en Cloudflare Workers Static Assets.

---

## Verificación local previa

```bash
npm run build
npm run deploy:check
```
