# SmartOrder

SmartOrder is a food ordering, staff POS, QR payment, and admin management system.

## Project Structure

```txt
frontend/  Next.js application
backend/   NestJS API
docs/      System description and development plan
```

## Requirements

- Node.js 20+
- npm
- MySQL

## Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at:

```txt
http://localhost:3000
```

Copy the environment example before running locally:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

## Backend

```bash
cd backend
npm install
npm run start:dev
```

The backend is configured to run at:

```txt
http://localhost:3001
```

Copy the environment example before running locally:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

## Prisma

Prisma has been initialized with MySQL. Phase 1 does not define the full business schema yet.

```bash
cd backend
npx prisma format
npx prisma generate
```

Detailed schema and migrations are planned for Phase 2.

## Phase 1 Scope

- Next.js frontend scaffold with TypeScript, Tailwind CSS, App Router, `src/`, ESLint, and import alias.
- shadcn/ui initialized with common UI components.
- NestJS backend scaffold.
- Prisma initialized for MySQL.
- Environment examples added.
- No business features, real auth flow, or detailed database schema implemented yet.
