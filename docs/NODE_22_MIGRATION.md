# Node.js 22 LTS Migration

SmartOrder currently supports Node.js 20.19.x while Node.js 22 is the target
runtime. The repository `.nvmrc` selects Node.js 22 for new development and
deployment environments.

## Why

- Future AWS SDK releases are expected to require Node.js 22 after 2027.
- Node.js 22 provides a longer supported production runway than Node.js 20.
- Running both versions during the transition exposes native module and build
  incompatibilities before production cutover.

## Rollout

1. **Compatibility:** CI runs backend and frontend checks on Node.js 20 and 22.
2. **Staging:** deploy Node.js 22 and verify Prisma/MariaDB, bcrypt, R2 uploads,
   PayOS webhooks, SMTP, Web Push, and all Socket.IO namespaces.
3. **Production canary:** move one instance to Node.js 22, monitor error rate,
   latency, memory, socket reconnects, and background provider failures.
4. **Cutover:** move all instances to Node.js 22 after a stable canary window.
5. **Cleanup:** remove Node.js 20 from CI and document Node.js 22 as the minimum.

Target the production cutover no later than 2026-12-31, before adopting an AWS
SDK release that no longer supports Node.js 20.

## Verification Gate

Run these checks on both runtimes during the compatibility phase:

```bash
cd backend
npm ci
npm run lint
npm run build
npm test -- --runInBand
npm audit --omit=dev

cd ../frontend
npm ci
npm run lint
npm run build
npm audit --omit=dev
```

Run backend E2E tests against a disposable MariaDB database before staging
sign-off. Never run migration reset or seed commands against production data.

## Rollback

Keep the previous Node.js 20 image available during the canary. Roll back if
the Node.js 22 instance shows provider failures, Prisma/native module errors,
unexpected socket disconnect growth, or a sustained regression in latency or
memory. Database migrations must remain backward compatible during this window.
