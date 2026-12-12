# Testing & Code Quality Strategy

## Backend (`backend/`)

- **Framework**: PHPUnit (`^11.5`) via `php artisan test` / `composer test`.
- **Unit Tests** (`tests/Unit/`): Test Application Actions and Domain logic in isolation using fake/mock contracts (e.g., `CheckSystemHealthActionTest` injecting a fake `HealthCheckerInterface`).
- **Feature Tests** (`tests/Feature/`): Test HTTP endpoints end-to-end (`HealthCheckTest`), verifying JSON response schemas, Laravel Service Container binding resolution/overrides, CORS headers, 404 responses, and 422 validation error payloads.
- **Formatting**: Laravel Pint (`composer lint` / `composer lint:check`).
- **Static Analysis**: PHPStan + Larastan level 6 (`composer analyse`).

## Frontend (`frontend/`)

- **Framework**: Vitest (`^5.1`) + `jsdom` + Testing Library (`@testing-library/react`, `@testing-library/jest-dom`).
- **Environment & Infrastructure Tests**: Verify `getEnvironmentConfig()` validation and `normalizeHttpError()` error classification (`timeout`, `network`, `validation`, `http`, `canceled`).
- **Service Contract Tests**: Use `MockHttpClient` (`src/infrastructure/mocks/`) to prove module services depend strictly on `HttpClient` rather than Axios (`health-service.test.ts`).
- **Component & UI State Tests**: Render organisms with `<AppProviders services={...}>` to verify `idle`, `loading` (skeleton + disabled action), `success`, `error`, and `reset` transitions (`HealthCheckPanel.test.tsx`).
- **Static Quality**: ESLint (`yarn lint`) and strict TypeScript (`yarn typecheck`).
