# Full-Stack Project Template (Laravel + Next.js)

Reusable full-stack repository template containing two independent applications in a single repository:

- **`backend/`**: PHP + Laravel REST API organized as a modular monolith (`Domain`, `Application`, `Infrastructure`, `Presentation`).
- **`frontend/`**: Next.js (App Router) + React + TypeScript (strict) + Styled Components + Axios, organized by modules with Atomic Design and explicit Dependency Inversion.

No product-specific business domain, entities, or credentials are baked into this template. Only a minimal technical health check integration (`GET /api/v1/health`) is included to validate end-to-end wiring.

---

## 1. Stack & Installed Versions

### Backend (`backend/`)

| Technology | Version | Notes |
| --- | --- | --- |
| PHP | `8.2.23` (`^8.2`) | Environment baseline |
| Laravel Framework | `12.77.0` (`^12.0`) | Latest stable line supporting PHP 8.2 (Laravel 13 requires PHP `>= 8.3`) |
| PHPUnit | `11.5.58` | Unit and feature testing |
| Laravel Pint | `1.30.4` | Code style formatting |
| Larastan / PHPStan | `3.16.0` / `2.4.0` | Static analysis (level 6) |

### Frontend (`frontend/`)

| Technology | Version | Notes |
| --- | --- | --- |
| Node.js | `v22.13.0` | LTS runtime |
| Yarn | `4.16.0` | Standardized package manager via Corepack (`yarn.lock`, `packageManager`) |
| Next.js | `16.5.1` | App Router (`compiler.styledComponents: true`) |
| React / React DOM | `19.3.1` | Client/Server components |
| TypeScript | `5.9.3` | Strict mode (`@/*` alias -> `./src/*`) |
| Styled Components | `6.7.0` | SSR `ServerStyleSheet` registry + typed theme (no Tailwind CSS) |
| Axios | `1.22.0` | Encapsulated behind `HttpClient` contract |
| Vitest | `5.1.2` | Unit and component tests with Testing Library |
| ESLint | `10.17.0` | `eslint-config-next` core-web-vitals + typescript |

---

## 2. Prerequisites

- PHP `>= 8.2` (with standard Laravel extensions: `bcmath`, `ctype`, `fileinfo`, `json`, `mbstring`, `openssl`, `pdo`, `tokenizer`, `xml`)
- Composer `>= 2.2`
- Node.js `>= 22.12.0` (or `^20.19.0`)
- Corepack enabled (`corepack enable`) for Yarn `4.16.0`

---

## 3. Repository Structure

```text
.
├── backend/
│   ├── app/
│   │   ├── Modules/
│   │   │   └── System/              # Technical module demonstrating DI & health check
│   │   │       ├── Application/
│   │   │       ├── Domain/
│   │   │       ├── Infrastructure/
│   │   │       └── Presentation/
│   │   ├── Shared/                  # Cross-module helpers (e.g. ApiResponse)
│   │   └── Providers/
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   ├── routes/
│   │   └── api.php                  # Versioned /api/v1 routes
│   ├── tests/
│   │   ├── Feature/
│   │   └── Unit/
│   ├── .env.example
│   ├── composer.json
│   ├── composer.lock
│   ├── phpstan.neon
│   └── pint.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/                     # Next.js App Router (layout, page, providers, registry)
│   │   ├── config/                  # Runtime environment validation
│   │   ├── infrastructure/          # HttpClient contract, AxiosHttpClient, HttpError, MockHttpClient
│   │   ├── modules/
│   │   │   └── system-health/       # Demonstrative module (Atomic Design + DI)
│   │   ├── shared/                  # Reusable UI primitives, constants, types, ServiceProvider
│   │   └── styles/                  # Theme tokens, GlobalStyle, DefaultTheme augmentation
│   ├── .env.example
│   ├── .yarnrc.yml
│   ├── next.config.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── vitest.config.mts
│   └── yarn.lock
├── docs/
│   ├── architecture/
│   └── guides/
├── .editorconfig
├── .gitattributes
├── .gitignore
├── LICENSE
└── README.md
```

---

## 4. Installing Dependencies

### Backend

```bash
cd backend
composer install
```

### Frontend

```bash
cd frontend
corepack enable
yarn install
```

> **Linux / Docker note:** If a preinstalled global `/usr/local/bin/yarn` (`1.22.22`) causes a `packageManager` mismatch error, enable Corepack (removing the legacy `/usr/local/bin/yarn` symlink first if `corepack enable` reports `EEXIST`):
>
> ```bash
> rm -f /usr/local/bin/yarn /usr/local/bin/yarnpkg
> corepack enable
> corepack prepare yarn@4.16.0 --activate
> ```

---

## 5. Environment Configuration

### Backend (`backend/.env`)

```bash
cd backend
cp .env.example .env
php artisan key:generate
```

Key variables in `backend/.env`:

- `APP_URL=http://localhost:8000`
- `APP_VERSION=1.0.0`
- `FRONTEND_URL=http://localhost:3000`
- `CORS_ALLOWED_ORIGINS="${FRONTEND_URL}"` — comma-separated list of allowed origins (required explicitly in production)
- `CORS_SUPPORTS_CREDENTIALS=false` — enable only if using cookie-based cross-origin auth
- `DB_CONNECTION=sqlite` (or `mysql` / `pgsql` depending on your database)

### Frontend (`frontend/.env.local`)

```bash
cd frontend
cp .env.example .env.local
```

Key variables in `frontend/.env.local`:

- `NEXT_PUBLIC_API_URL=http://localhost:8000` — required and validated at startup
- `NEXT_PUBLIC_API_TIMEOUT_MS=10000` — positive integer timeout in milliseconds
- `NEXT_PUBLIC_API_WITH_CREDENTIALS=false` — matches backend CORS credentials setting

> Never place secrets, private keys, or internal credentials in `NEXT_PUBLIC_*` variables.

---

## 6. Running the Applications

Run each application in its own terminal:

### Start Backend

```bash
cd backend
php artisan serve
# Listening on http://127.0.0.1:8000
```

Test the health endpoint directly:

```bash
curl -i http://127.0.0.1:8000/api/v1/health
```

### Start Frontend

```bash
cd frontend
yarn dev
# Listening on http://localhost:3000
```

Open `http://localhost:3000` and click **Check API Health** to verify end-to-end communication with Laravel.

---

## 7. Running Tests & Quality Checks

### Backend

```bash
cd backend
composer test        # PHPUnit unit and feature tests
composer lint:check  # Laravel Pint style check
composer analyse     # PHPStan + Larastan static analysis
```

### Frontend

```bash
cd frontend
yarn test            # Vitest unit and component tests
yarn typecheck       # TypeScript strict verification
yarn lint            # ESLint
yarn build           # Production Next.js build
```

---

## 8. Adding a New Module (Backend)

Example: adding a hypothetical `Billing` module (`app/Modules/Billing/`):

1. **Domain**: Create `Domain/Contracts/InvoiceGatewayInterface.php` and domain value objects/entities.
2. **Application**: Create `Application/Actions/CreateInvoiceAction.php` injecting `InvoiceGatewayInterface`.
3. **Infrastructure**: Implement `InvoiceGatewayInterface` and bind it in `Infrastructure/Providers/BillingServiceProvider.php`, registering the provider in `bootstrap/providers.php`.
4. **Presentation**: Create thin controllers, `FormRequest` classes, and `JsonResource` classes under `Presentation/Http/`, returning `ApiResponse::success(...)`.
5. **Routing**: Add versioned routes inside `Route::prefix('v1')->group(...)` in `routes/api.php`.
6. **Tests**: Add Unit tests mocking the contract and Feature tests against `/api/v1/...`.

---

## 9. Adding a New Module (Frontend)

Example: adding a hypothetical `billing` module (`src/modules/billing/`):

1. Create `types/`, `utils/`, `assets/`, `mocks/`, `skeletons/`, `atoms/`, `molecules/`, `organisms/`, `templates/`.
2. Define `BillingServiceContract` and `HttpBillingService` in `services/`, injecting `HttpClient` (never import Axios directly).
3. Register the service in the Composition Root (`src/shared/services/service-provider.tsx`).
4. Create module hooks in `hooks/` reading `useServices()`.
5. Wire the route page in `src/app/<route>/page.tsx` importing the module's template.
6. Test services with `MockHttpClient` (`src/infrastructure/mocks/`) and UI with `<AppProviders services={...}>`.

---

## 10. Architecture & Conventions Documentation

- [Backend Modular Architecture](docs/architecture/backend-modular-architecture.md)
- [Frontend Modules & Atomic Design](docs/architecture/frontend-modules-and-atomic-design.md)
- [Styled Components with Next.js App Router](docs/architecture/styled-components-app-router.md)
- [HTTP Communication Flow & Dependency Inversion](docs/architecture/http-communication-flow.md)
- [Testing Strategy](docs/architecture/testing-strategy.md)
- [Guide: Adding a Feature End-to-End](docs/guides/adding-a-feature-end-to-end.md)

---

## 11. Using This Repository for a New Project

### Option A: GitHub Template

Click **Use this template** -> **Create a new repository** on GitHub, then clone your new repository.

### Option B: Manual Clone

```bash
git clone https://github.com/Alberttavares/personal-project_template.git my-new-project
cd my-new-project
rm -rf .git
git init
```

Then update `LICENSE`, `README.md`, `backend/.env.example` (`APP_NAME`), and `frontend/package.json` (`name`) for your product.

---

## 12. Production Readiness Checklist (For Derived Projects)

Before deploying any project built from this template to production:

- [ ] Choose and configure your production database driver (`mysql`, `pgsql`, etc.) and run migrations.
- [ ] Choose and configure your authentication strategy (e.g., Sanctum, OAuth/OIDC, or session cookies) and update `CORS_SUPPORTS_CREDENTIALS` accordingly.
- [ ] Set `APP_ENV=production`, `APP_DEBUG=false`, and generate a secure `APP_KEY`.
- [ ] Set `CORS_ALLOWED_ORIGINS` strictly to your production frontend origin(s).
- [ ] Configure `NEXT_PUBLIC_API_URL` to your production HTTPS API URL.
- [ ] Configure API rate limiting, structured log shipping, and queue workers if background jobs are added.
- [ ] Verify CI checks pass using committed lockfiles (`composer.lock`, `yarn.lock`).
