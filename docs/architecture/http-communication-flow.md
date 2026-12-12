# HTTP Communication Flow & Dependency Inversion

## Architectural Principle

Frontend modules and React components **never import Axios directly**. Instead:

1. `src/infrastructure/http/contracts/http-client.ts` defines a framework-agnostic `HttpClient` interface (`get`, `post`, `put`, `patch`, `delete`).
2. `src/infrastructure/http/adapters/axios-http-client.ts` implements `HttpClient` using Axios, centralizing base URL, timeout, headers, `withCredentials`, and response error normalization.
3. `src/infrastructure/http/errors/http-error.ts` converts Axios/network/timeout/validation failures into a typed `HttpError` without exposing stack traces, headers, or sensitive backend details.
4. `src/shared/services/service-provider.tsx` acts as the **Composition Root**, instantiating `AxiosHttpClient` and module services (such as `HttpHealthService`) and exposing them via React Context (`ServiceProvider` / `useServices`).
5. Tests replace `HttpClient` with `MockHttpClient` (`src/infrastructure/mocks/mock-http-client.ts`) or pass fake services into `<AppProviders services={...}>`.

## Request Lifecycle

```text
UI Component (HealthCheckPanel)
  -> Module Hook (useSystemHealth)
  -> Service Contract (HealthServiceContract via ServiceProvider)
  -> HttpClient Contract (HttpHealthService -> HttpClient.get)
  -> AxiosHttpClient Adapter (Axios + Interceptors + Environment Config)
  -> HTTP GET /api/v1/health
  -> Laravel Cors Middleware + Route + HealthCheckController
  -> CheckSystemHealthAction -> HealthCheckerInterface -> ApplicationHealthChecker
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
    "service": "Fullstack Template API",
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
- `AxiosHttpClient` and `HttpHealthService` are plain TypeScript classes with zero React dependency, so they can also be instantiated directly in unit tests or server-side helpers when needed.
- Never place secrets, private tokens, or internal URLs in `NEXT_PUBLIC_*` environment variables.
