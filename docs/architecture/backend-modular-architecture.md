# Backend Modular Architecture (Laravel)

## Overview

The backend is structured as a **modular monolith** in Laravel 12 (`PHP ^8.2`). It preserves Laravel's native directories (`bootstrap/`, `config/`, `database/`, `routes/`, `storage/`, `tests/`) and organizes domain capabilities into cohesive modules under `app/Modules/`, alongside cross-cutting technical utilities in `app/Shared/`.

## PSR-4 Namespaces

`composer.json` maps `App\` to `app/`, so module namespaces map directly to directory paths without extra autoload rules:

- `app/Modules/<ModuleName>/...` -> `App\Modules\<ModuleName>\...`
- `app/Shared/...` -> `App\Shared\...`

## Layer Responsibilities

Each module separates responsibilities pragmatically into four layers when the complexity of the module justifies them:

1. **Domain** (`Domain/`)
   - Contracts (interfaces), Value Objects, Entities, Enums, and Domain Exceptions.
   - Must stay independent from HTTP (`Request`, `JsonResponse`), Eloquent, or framework details whenever possible.
   - Example: `App\Modules\System\Domain\Contracts\HealthCheckerInterface` and `HealthStatus`.

2. **Application** (`Application/`)
   - Actions / Use Cases, Queries, and DTOs that orchestrate domain rules.
   - Depends on Domain contracts, never on concrete Infrastructure classes.
   - Example: `App\Modules\System\Application\Actions\CheckSystemHealthAction`.

3. **Infrastructure** (`Infrastructure/`)
   - Concrete implementations of Domain contracts (Eloquent repositories, external HTTP integrations, system probes) and module Service Providers.
   - Registers bindings in Laravel's Service Container (`$this->app->bind(Contract::class, Implementation::class)`).
   - Example: `ApplicationHealthChecker` and `SystemServiceProvider` (registered in `bootstrap/providers.php`).

4. **Presentation** (`Presentation/Http/`)
   - Thin Controllers, Form Requests (HTTP input validation), and API Resources (response serialization).
   - Controllers delegate work to Application Actions and return standardized responses via `App\Shared\Presentation\Http\Responses\ApiResponse`.

## Dependency Flow

```text
HTTP Request
  -> Route (/api/v1/...)
  -> Presentation (Controller + FormRequest)
  -> Application (Action / Use Case)
  -> Domain (Contracts + Rules + Value Objects)
  <- Infrastructure (Service Provider binds Contract -> Implementation)
  -> Presentation (API Resource + ApiResponse JSON)
```

## Pragmatism Rules

- Small or simple modules do not need empty placeholder layers or unused files.
- Do not create generic `BaseController`, `BaseService`, or `BaseRepository` abstractions.
- Create Repositories only when they provide meaningful decoupling or query encapsulation beyond trivial Eloquent calls.

## API Versioning, Error Handling, and CORS

- Routes are declared in `routes/api.php` and registered in `bootstrap/app.php` under `/api`, versioned with `Route::prefix('v1')`.
- `bootstrap/app.php` normalizes API exceptions (`ValidationException`, `AuthenticationException`, `AuthorizationException`, `ModelNotFoundException`/`NotFoundHttpException`, and unexpected `Throwable`) into consistent JSON via `ApiResponse::error(...)`.
- `config/cors.php` restricts allowed origins using `CORS_ALLOWED_ORIGINS` (or `FRONTEND_URL` outside production) and disables wildcards by default.
