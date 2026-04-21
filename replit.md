# Thrive Doctor — multi-artifact workspace

This project has been migrated from a single `client/`+`server/` layout into a pnpm workspace with multiple artifacts.

## Layout

- `artifacts/thrive/` — React + Vite frontend (the main website). Runs on port 5000.
- `artifacts/api-server/` — Express API. Runs on port 3001.
- `artifacts/mockup-sandbox/` — design playground (preserved).
- `lib/db/` — Drizzle schema + DB client (`@workspace/db`).
- `.migration-backup/` — original `client/`/`server/`/`shared/` source kept for reference.

## Workflows

- `Start application` — `cd artifacts/thrive && PORT=5000 BASE_PATH=/ API_PROXY_TARGET=http://127.0.0.1:3001 pnpm dev`
- `API Server` — `cd artifacts/api-server && PORT=3001 pnpm dev`

The frontend's Vite dev server proxies `/api/*` to the API server.

## Database

- DB schema lives in `lib/db/src/schema/schema.ts`.
- Push schema with: `pnpm --filter @workspace/db run push`.

## Notes

- Aliases in `artifacts/thrive`: `@/*` → `src/*`, `@shared/*` → `lib/db/src/schema/*`, `@assets/*` → `attached_assets/*`.
- Imports in api-server: `@workspace/db` re-exports the schema.
