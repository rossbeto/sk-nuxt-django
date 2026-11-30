# sk-nuxt-django

sk-nuxt-django: generated from the skeletons catalog

Generated from the `nuxt-django` template of the skeletons catalog.

> Generated in the catalog's generation pass (2026-11-28) and **not yet verified** by the catalog harness.

| Folder | What |
|---|---|
| `web/` | Nuxt 4 (SSR, TypeScript strict): pages `/` (notes) and `/jobs` (starts a Job/JobItem job, shows progress), `useApi()` with Django CSRF handling, Zod form validation, Vitest, one Playwright e2e |
| `api/` | the catalog's `py-django` (Django Ninja API, Job/JobItem, Celery, admin), with its own README and `make ci`; update it with `cd api && copier update` |

```bash
make setup
make up            # Nuxt http://127.0.0.1:14700  ·  API http://127.0.0.1:14710
make ci            # web: lint, typecheck, unit tests, image; api: its own make ci
make smoke         # the stack + one Playwright test through Nuxt to Django (needs `pnpm --dir web exec playwright install chromium`)
```

**Same origin.** Nuxt proxies `/api/**` to Django (`routeRules`), so the browser talks to one origin: Django's
session and `csrftoken` cookies work without CORS, and `useApi()` echoes the token in `X-CSRFToken` on unsafe
requests. **Typed client.** `pnpm --dir web gen:api` regenerates `web/app/client` from the API's OpenAPI document.
