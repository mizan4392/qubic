# Docker deployment and local development

The default Compose configuration builds and runs production images. The admin
always uses the production server; Next.js hot-reload WebSockets are not used
by its login flow. Local development settings are isolated in
`compose.development.yaml`.

## Production deployment

Configure the root `.env` with production values before deploying. In
particular, set `NEXT_PUBLIC_API_BASE_URL` to the public HTTPS API base URL,
`NEXT_PUBLIC_SITE_URL` to the canonical website URL, `CORS_ORIGINS` to the
exact website and admin origins, and use production database and JWT secrets.
Do not use the local defaults from `.env.example`.

Build and start the production stack with:

```sh
docker compose up --build -d
```

The admin and website use their standalone production images. The API is
available to the reverse proxy at `127.0.0.1:6001`, the website at
`127.0.0.1:6000`, and the admin at `127.0.0.1:6002`. The API health check is
`/api/v1/health`. Swagger is disabled in production.

Pending API migrations run in the one-shot `qubic-migrate` service before the
API starts. Uploaded images and the PostgreSQL database use named volumes and
are retained when containers are recreated.

When admin and API are on subdomains of the same parent domain, set
`AUTH_COOKIE_DOMAIN` on the API to that shared parent domain (for example,
`.mizan-dev.com`) and list the exact admin origin in `CORS_ORIGINS`. Production
authentication cookies are secure, so serve the admin and API over HTTPS.

The earlier explicit production command remains supported, but is no longer
required:

```sh
docker compose -f compose.yaml -f compose.production.yaml up --build -d
```

## Local development

Copy `.env.example` to `.env` in the repository root, then explicitly enable
the development overlay:

```sh
docker compose -f compose.yaml -f compose.development.yaml up --build
```

Open the public website at <http://localhost:6000>, the admin app at
<http://localhost:6002>, API docs at <http://localhost:6001/api/v1/docs>, and
the API health check at <http://localhost:6001/api/v1/health>. The public
website uses `next dev` and HMR in this configuration. The admin has no
development/HMR target or script; it always uses its production image.

Because the admin does not bind-mount its source or run `next dev`, rebuild it
after local admin code changes:

```sh
docker compose -f compose.yaml -f compose.development.yaml up --build -d qubic-admin
```

To run the admin directly on the host without Docker, configure
`NEXT_PUBLIC_API_BASE_URL`, then build and start it:

```sh
pnpm --dir travel-admin build
pnpm --dir travel-admin start
```

The local defaults use a PostgreSQL database named `travel_api` and expose it
to host tools at `127.0.0.1:5433`. Change `POSTGRES_HOST_PORT` in `.env` to
use another host port. Local credentials and the development JWT secret are
for development only; never use them in production.

`NEXT_PUBLIC_API_BASE_URL` is used by browser requests and defaults to
`http://localhost:6001/api/v1` for development. `API_INTERNAL_BASE_URL` is
used by server-side requests to reach the API over the Compose network.
`CORS_ORIGINS` must contain the exact local website and admin origins.

To create the initial local admin account and sample content, copy
`travel-api/.env.example` to `travel-api/.env` if needed, set
`SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD`, then explicitly run:

```sh
docker compose -f compose.yaml -f compose.development.yaml --profile seed run --rm qubic-seed
```

The seed command is idempotent and fails if either credential is missing.

To apply a new migration while the stack is already running:

```sh
docker compose -f compose.yaml -f compose.development.yaml run --rm qubic-migrate
```

Stop the local stack with:

```sh
docker compose -f compose.yaml -f compose.development.yaml down
```

This keeps named database and upload volumes. Do not add `-v` unless you
intend to delete that persisted data.

## Images and runtime configuration

Each app has a multi-stage Dockerfile. Production frontends use Next.js
standalone output and run as the non-root `node` user. The admin
`NEXT_PUBLIC_API_BASE_URL` is embedded in the browser bundle at image-build
time; changing only the runtime container variable is not enough. Rebuild the
admin image after changing that URL.

To diagnose authentication after deployment, inspect the browser Console and
Network tabs for the `[admin-auth]` login step and API status, and inspect
server-side session verification with:

```sh
docker compose logs --tail=100 qubic-admin qubic-server
```
