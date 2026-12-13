# HTTP Communication Flow & Dependency Inversion

## Architectural Principle

Frontend modules and React components **never import Axios directly**. Instead:

1. `src/infrastructure/http/contracts/http-client.ts` defines a framework-agnostic `HttpClient` interface (`get`, `post`, `put`, `patch`, `delete`).
2. `src/infrastructure/http/adapters/axios-http-client.ts` implements `HttpClient` using Axios, centralizing base URL, timeout, headers, `withCredentials`, and response error normalization.
3. `src/infrastructure/http/errors/http-error.ts` converts Axios/network/timeout/validation failures into a typed `HttpError` without exposing stack traces, headers, or sensitive backend details.
4. `src/shared/services/service-provider.tsx` acts as the **Composition Root**, instantiating `AxiosHttpClient` (and module services as modules are added) and exposing them via React Context (`ServiceProvider` / `useServices`).
5. Tests replace `HttpClient` with `MockHttpClient` (`src/infrastructure/mocks/mock-http-client.ts`) or pass fake dependencies into `<AppProviders services={...}>`.

## Request Lifecycle

```text
UI Component
  -> Module Hook
  -> Module Service Contract (using injected HttpClient from ServiceProvider)
  -> AxiosHttpClient Adapter (Axios + Interceptors + Environment Config)
  -> HTTP Request (/api/v1/...)
  -> Laravel Cors Middleware + Route + Controller
  -> Application Action -> Domain Contract -> Infrastructure Implementation
  <- Standardized JSON Envelope (ApiResponse)
```

## Standardized JSON Contract

### Success Envelope

```json
{
  "success": true,
  "message": "Service is healthy.",
  "data": {
    "status": "ok",
    "service": "Forge Lab API",
    "environment": "local",
    "version": "1.0.0",
    "checked_at": "2026-06-01T12:00:00+00:00"
  }
}
```

### Error Envelope

```json
{
  "success": false,
  "message": "The given data was invalid.",
  "code": "VALIDATION_ERROR",
  "errors": {
    "email": ["The email field is required."]
  }
}
```

## Server Components vs Client Components

- `ServiceProvider` and `useServices()` are Client Components intended for interactive browser requests using `NEXT_PUBLIC_API_URL`.
- `AxiosHttpClient` resolves `createHttpConfig()` lazily when an HTTP method (`get`, `post`, `put`, `patch`, `delete`) is invoked. As a result, static page prerendering (`yarn build`) and frontend-only deployments succeed without `NEXT_PUBLIC_API_URL` configured, while any actual HTTP call without a valid `NEXT_PUBLIC_API_URL` fails explicitly with a clear configuration error (no silent `localhost` or dummy URL fallback).
- Configure `NEXT_PUBLIC_API_URL` in `frontend/.env.local` for local development (e.g. `http://localhost:8000`) and in your hosting platform's environment variables (such as Vercel) for production builds that consume the backend API.
- `AxiosHttpClient` and module services built on `HttpClient` are plain TypeScript classes with zero React dependency, so they can also be instantiated directly in unit tests or server-side helpers when needed.
- Never place secrets, private tokens, or internal URLs in `NEXT_PUBLIC_*` environment variables.
