# Frontend (Next.js + TypeScript + Styled Components)

Next.js 16 App Router frontend organized by modules with Atomic Design, Styled Components SSR registry, and a dependency-inverted Axios HTTP layer.

## Requirements

- Node.js `^20.19.0 || ^22.12.0 || >=24.0.0` (verified on Node `v22.13.0`)
- Yarn `4.16.0` (managed via Corepack and declared in `packageManager`)

## Setup

```bash
corepack enable
yarn install
cp .env.example .env.local
```

> **Linux / Docker note:** If `/usr/local/bin/yarn` (`1.22.22`) is preinstalled and blocks `packageManager: "yarn@4.16.0"`, enable Corepack so its shim takes precedence (or remove the legacy symlink first if needed):
>
> ```bash
> rm -f /usr/local/bin/yarn /usr/local/bin/yarnpkg
> corepack enable
> corepack prepare yarn@4.16.0 --activate
> ```

Set `NEXT_PUBLIC_API_URL` in `.env.local` (for example `http://localhost:8000`).

## Commands

```bash
# Start development server on http://localhost:3000
yarn dev

# Run production build
yarn build

# Start production server
yarn start

# Run ESLint
yarn lint

# Run TypeScript strict check
yarn typecheck

# Run unit and component tests (Vitest + Testing Library)
yarn test
```

## Architecture Highlights

- **No Tailwind CSS**: Styling uses `styled-components` with `StyledComponentsRegistry` (`src/app/registry.tsx`) and `compiler.styledComponents: true` (`next.config.ts`).
- **Dependency Inversion**: Modules depend on `HttpClient` (`src/infrastructure/http/contracts/http-client.ts`) and service contracts injected via `ServiceProvider` (`src/shared/services/service-provider.tsx`), never importing Axios directly.
