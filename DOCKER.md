# Local Docker development

This repository contains two Next.js frontends and a NestJS API. The root
Compose stack starts all three apps plus PostgreSQL, runs pending API migrations
before the API starts, and keeps database data and uploaded images in named
volumes.

## Start the stack

Docker Engine and the Compose plugin are required.

```sh
docker compose up --build
```

Open the public website at <http://localhost:6000>, the admin app at
<http://localhost:6002>, and the API docs at
<http://localhost:6001/api/v1/docs>. The API health check is at
<http://localhost:6001/api/v1/health>.

Compose has local-only database credentials and a development JWT secret so
the stack can start without extra setup. To customize them, copy `.env.example`
to `.env` in the repository root and change the values. Never use these
development defaults in production. PostgreSQL is available to containers on
the Compose network and to host tools at `127.0.0.1:5433` by default. Change
`POSTGRES_HOST_PORT` in the root `.env` to use another host port.

Connect from a local database client with host `127.0.0.1`, port `5433`,
database `travel_api`, user `postgres`, and the `POSTGRES_PASSWORD` from the
root `.env` (defaults to `postgres` for local development only).

Set `NEXT_PUBLIC_API_BASE_URL` in the root `.env` to choose the browser-facing
API URL; it defaults to `http://localhost:6001/api/v1` for local development.
Compose passes this value into the admin image build and both apps at runtime.
Both Next.js apps use `API_INTERNAL_BASE_URL` for server-side requests so those
requests use the Compose network rather than the browser's `localhost`.

When deploying the admin and API on different subdomains of the same parent
domain, set `AUTH_COOKIE_DOMAIN` on the API to that shared parent domain (for
example, `.mizan-dev.com`) so the admin server can read the API session cookie.
Also include the exact admin origin in the API's `CORS_ORIGINS`. Leave the
cookie domain empty for local development.

If login succeeds but the admin panel does not open, check the browser
Developer Tools **Console** and **Network** tabs for the `[admin-auth]` login
step and API response status. For server-side session verification errors,
inspect the container logs:

```sh
docker compose -f compose.yaml -f compose.production.yaml logs --tail=100 qubic-admin qubic-server
```

Confirm that the `NEXT_PUBLIC_API_BASE_URL` build-time value points to the
public HTTPS API address and that the API's `CORS_ORIGINS`,
`AUTH_COOKIE_DOMAIN`, and `AUTH_COOKIE_NAME` match the deployed admin/API
domains and cookie settings.

The base Compose file is for development and runs Next.js with `next dev`, which
opens Next.js's hot-reload WebSocket. For deployment, use the production
override so the frontends and API run their built production targets instead:

```sh
docker compose -f compose.yaml -f compose.production.yaml up --build -d
```

## Development workflow

The app source directories are bind-mounted for hot reload. Dependencies and
Next.js build caches use named volumes, so they stay isolated from host
`node_modules` and `.next` directories.

Pending schema migrations run automatically when the stack starts. This does
not add sample content or create an admin account. After adding a migration
while the stack is already running, apply it with:

```sh
docker compose run --rm qubic-migrate
```

Seeding is opt-in and is never run by `docker compose up`. To create the initial
admin account and sample content, copy `travel-api/.env.example` to
`travel-api/.env` if needed, set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD`
there, then explicitly run:

```sh
docker compose --profile seed run --rm qubic-seed
```

The seed command is idempotent and can be run again when needed. If either
credential is missing, the seed command fails with a validation error instead
of creating an account with default credentials. It waits for the database
migrations but does not start the API or claim its host port.

Stop the apps with `docker compose down`. The named PostgreSQL and uploads
volumes are retained.

## Production images

Each app Dockerfile has a `production` target. These targets install from the
checked-in pnpm lockfiles, build the NestJS or Next.js app, and run as the
non-root `node` user. Next.js uses its standalone output. Supply production
configuration and secrets through your deployment platform, and run database
migrations as a separate deployment step rather than starting the development
Compose stack in production.

`NEXT_PUBLIC_API_BASE_URL` is embedded in the admin browser bundle during image
build, so setting it only as a runtime container variable has no effect on
browser requests. The admin Dockerfile requires this build argument. Compose
reads it from the root `.env` and passes it to the build. For other build
systems, configure the same variable as a build argument or build-time
variable in your deployment settings.

Configure `API_INTERNAL_BASE_URL` at runtime as well when the admin server can
reach the API through a private network address.
