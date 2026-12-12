# Frontend (Next.js + TypeScript + Styled Components)

Next.js 16 App Router frontend organized by modules with Atomic Design, Styled Components SSR registry, and a dependency-inverted Axios HTTP layer.

## Requirements

- Node.js `^20.19.0 || ^22.12.0 || >=24.0.0` (verified on Node `v22.13.0`)
- pnpm `10.x`

## Setup

```bash
pnpm install
cp .env.example .env.local
```

Set `NEXT_PUBLIC_API_URL` in `.env.local` (for example `http://localhost:8000`).

## Commands

```bash
# Start development server on http://localhost:3000
pnpm dev

# Run production build
pnpm build

# Start production server
pnpm start

# Run ESLint
pnpm lint

# Run TypeScript strict check
pnpm typecheck

# Run unit and component tests (Vitest + Testing Library)
pnpm test
```

## Architecture Highlights

- **No Tailwind CSS**: Styling uses `styled-components` with `StyledComponentsRegistry` (`src/app/registry.tsx`) and `compiler.styledComponents: true` (`next.config.ts`).
- **Dependency Inversion**: Modules depend on `HttpClient` (`src/infrastructure/http/contracts/http-client.ts`) and service contracts injected via `ServiceProvider` (`src/shared/services/service-provider.tsx`), never importing Axios directly.
