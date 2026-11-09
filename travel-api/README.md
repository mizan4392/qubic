# travel-api

REST API for **Qubic International Travel**. It is the integration point between
the two frontends:

- `travel-website` — the public Next.js website
- `travel-admin` — the separate Next.js admin UI

The three are **separate repositories** and talk to each other **only** over
this HTTP API. There is no shared workspace, no shared lockfile, and no shared
package here.

## Stack

| | |
| --- | --- |
| Runtime | Node.js >= 20.19 |
| Framework | NestJS 11 (`@nestjs/core` 11.2.7) on Express |
| Language | TypeScript 5.9 (strict, `noUncheckedIndexedAccess`) |
| Package manager | pnpm 12 (`pnpm@12.11.2`) |
| Test runner | Jest 29 + ts-jest + supertest |
| Lint / format | ESLint 9 (flat config) + Prettier 3 |

## Getting started

```bash
# 1. Install dependencies
pnpm install

# 2. Configure the environment
cp .env.example .env

# 3. Run in watch mode
pnpm dev
```

The API listens on `http://localhost:4000/api/v1` by default.

```bash
# health check
curl http://localhost:4000/api/v1/health
```

## Configuration

All configuration is read from environment variables (see `.env.example`).
The file is loaded from `.env.local` then `.env`.

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `PORT` | no | `4000` | TCP port the API binds to. |
| `NODE_ENV` | no | `development` | Runtime mode. |
| `API_PREFIX` | no | `api` | Global URL prefix. |
| `API_VERSION` | no | `1` | URI version segment. |
| `CORS_ORIGINS` | **yes** | — | Comma-separated allowlist of the website and admin origins. |
| `UPLOADS_DIR` | no | `uploads` | Local directory for uploaded service images; configure persistent storage before production use. |

### CORS is an explicit allowlist

`CORS_ORIGINS` is **required** and the API **refuses to boot** without it, or
if it contains `*`. Only the origins listed there may call the API — for
example the public website (`http://localhost:3000`) and the admin panel
(`http://localhost:3001`). This keeps the two frontends decoupled while
preventing arbitrary sites from driving the API with the admin session cookie.

### Versioning

Every route is served under `/<API_PREFIX>/v<API_VERSION>`. The version is part
of the path, so a future incompatible change ships as `/api/v2` alongside
`/api/v1` rather than breaking the frontends.

## Scripts

| Script | Description |
| --- | --- |
| `pnpm dev` | Start the API in watch mode. |
| `pnpm build` | Compile TypeScript to `dist/`. |
| `pnpm start` | Run the compiled/source entry point. |
| `pnpm start:prod` | Run the built server (`dist/main`). |
| `pnpm start:debug` | Start with the inspector attached. |
| `pnpm lint` | Lint `src/` and `test/`. |
| `pnpm lint:fix` | Lint and auto-fix. |
| `pnpm typecheck` | Type-check without emitting. |
| `pnpm test` | Run unit tests (`*.spec.ts`). |
| `pnpm test:watch` | Unit tests in watch mode. |
| `pnpm test:cov` | Unit tests with coverage. |
| `pnpm test:e2e` | Run end-to-end tests (`test/*.e2e-spec.ts`). |
| `pnpm format` | Format with Prettier. |
| `pnpm format:check` | Check formatting without writing. |

## API surface

The scaffold currently exposes a single endpoint:

### `GET /api/v1/health`

```json
{
  "status": "ok",
  "uptime": 42,
  "timestamp": "2026-10-22T01:04:59.404Z"
}
```

Errors from every endpoint use one consistent shape:

```json
{
  "statusCode": 404,
  "message": "Cannot GET /api/v1/nope",
  "path": "/api/v1/nope",
  "timestamp": "2026-10-22T01:04:59.404Z"
}
```

### Local service image uploads

Authenticated admins and editors can upload a service image with
`POST /api/v1/admin/uploads/service-image`, using a multipart field named
`file`. JPEG, PNG, and WebP files up to 5 MB are accepted. The API stores
images under `UPLOADS_DIR` (by default, `travel-api/uploads`, independent of
the shell's current directory) and serves them from the API origin at
`/uploads/<filename>`. The returned relative URL is saved on the service and
rendered by the website.

This filesystem storage is intended for local development. Before deploying,
replace it with persistent object storage or mount a durable volume, and
configure the public image URL/storage lifecycle accordingly. Ephemeral
application filesystems can lose uploaded media on restart or redeployment.

## Deployment assumptions

- The server binds `0.0.0.0` and sends `helmet` security headers.
- `CORS_ORIGINS` must be set to the deployed website and admin origins.
- Set `NODE_ENV=production` in production.
- No database is wired up yet; the health endpoint is deliberately
  database-free so it can be used as a container liveness probe.

## Project layout

```
src/
  main.ts                        bootstrap: helmet, CORS, versioning, pipes
  app.module.ts                  root module
  config/app.config.ts           validated env configuration
  common/api-error.ts            shared error payload type
  common/filters/                global exception filter
  health/                        health controller, service, types
test/
  app.e2e-spec.ts                supertest end-to-end suite
  jest-e2e.json                  e2e jest configuration
```

## Note on `pnpm-workspace.yaml`

**This repository is not a workspace** — it contains a single project and
`pnpm list -r` reports exactly one entry. The `pnpm-workspace.yaml` file exists
only because pnpm 12 reads `overrides` and `onlyBuiltDependencies` from that
file; they are ignored in `package.json` (pnpm 12 warns: *"The `pnpm` field in
package.json is no longer read by pnpm"*). The file deliberately has **no
`packages:` key**, so no sibling app directories are picked up.

The `schema-utils: 4.7.0` override resolves a peer-dependency conflict:
`@nestjs/cli@11.0.24` pins `webpack@5.106.2`, whose `terser-webpack-plugin`
pulls `schema-utils@4.8.1`, which requires peer `webpack ^5.112.0`. Pinning
`schema-utils` to `4.7.0` (which declares no webpack peer) satisfies both
without forcing an unsupported webpack version.
