# Production Deployment

This checklist covers the NestJS API, Next.js frontend, MariaDB, and realtime
traffic. Use immutable artifacts and inject secrets through the deployment
platform; never copy committed example values into production.

## CI Gate

`.github/workflows/quality.yml` validates backend and frontend on Node.js 20 and
22 during the Node.js 22 transition. A release candidate must pass lint, build,
unit tests, and production dependency audit. Backend E2E tests remain a release
gate and must use a disposable database whose name contains `test`.

## Backend

1. Install with `npm ci` and build with `npm run build`.
2. Provide the validated variables documented in `backend/.env.example`.
3. Run `npx prisma migrate deploy` once per release before application traffic.
4. Start the immutable build with `npm run start:prod`.
5. Verify `GET /health` and the three Socket.IO namespaces: `/`, `/orders`, and
   `/payments`.

Do not run `prisma migrate dev`, reset, or seed against production.

## Frontend

1. Provide the variables documented in `frontend/.env.example` at build time.
2. Install with `npm ci`, build with `npm run build`, then start with
   `npm run start`.
3. `NEXT_PUBLIC_API_URL` must be the public HTTPS backend origin and must support
   WebSocket upgrades.

## Reverse Proxy

- Terminate TLS at the load balancer or reverse proxy.
- Forward `/socket.io/` with HTTP/1.1 upgrade headers and a timeout longer than
  the Socket.IO heartbeat interval.
- Preserve the configured frontend origin for CORS checks.
- Use sticky sessions until a shared Socket.IO adapter is deployed for multiple
  backend instances.

## Release Verification

- Login and refresh-token rotation work for customer, staff, and admin roles.
- Order, payment, and notification events reconnect and rejoin authorized rooms.
- PayOS webhook signature verification updates the same order exactly once.
- SMTP, R2, Web Push, and geocoding provider credentials work from staging.
- Database backup and rollback artifacts exist before migration deployment.

## Rollback

Keep the previous frontend and backend artifacts deployable. Application rollback
is allowed only while database migrations remain backward compatible. If a
migration is not backward compatible, use a forward repair migration instead of
resetting production data.
