# Guide: Adding a Feature End-to-End

This walkthrough shows how to add a new module (using a hypothetical `Reports` feature as a clearly marked example) without modifying the core HTTP or Dependency Injection infrastructure.

## 1. Backend (Laravel)

1. **Domain Contract & Value Object/Entity** (`backend/app/Modules/Reports/Domain/`):
   - Define an interface such as `ReportSummaryProviderInterface` in `Domain/Contracts/`.
2. **Application Action** (`backend/app/Modules/Reports/Application/Actions/`):
   - Inject `ReportSummaryProviderInterface` via constructor and implement `execute()`.
3. **Infrastructure Implementation & Service Provider** (`backend/app/Modules/Reports/Infrastructure/`):
   - Implement `ReportSummaryProviderInterface` (e.g., querying Eloquent or an external service).
   - Create `ReportsServiceProvider` binding the contract to the implementation, and register it in `backend/bootstrap/providers.php`.
4. **Presentation Layer** (`backend/app/Modules/Reports/Presentation/Http/`):
   - Create a `FormRequest` in `Requests/` for input validation.
   - Create a `JsonResource` in `Resources/` for consistent output serialization.
   - Create a thin Controller in `Controllers/` that delegates to the Action and returns `ApiResponse::success(...)`.
5. **Versioned Route** (`backend/routes/api.php`):
   - Register the route inside `Route::prefix('v1')->group(...)`.
6. **Tests** (`backend/tests/`):
   - Add a Unit test mocking the Domain contract, and a Feature test calling the `/api/v1/...` endpoint.

## 2. Frontend (Next.js + Styled Components)

1. **Types** (`frontend/src/modules/reports/types/`):
   - Define response and view-model TypeScript interfaces.
2. **Endpoint Constant** (`frontend/src/shared/constants/api-endpoints.ts`):
   - Add the new `/api/v1/...` route constant.
3. **Service Contract & Implementation** (`frontend/src/modules/reports/services/`):
   - Define `ReportsServiceContract` and `HttpReportsService` accepting `HttpClient` via constructor injection (do **not** import Axios).
4. **Composition Root** (`frontend/src/shared/services/service-provider.tsx`):
   - Add `reportsService: ReportsServiceContract` to `AppServices` and instantiate `new HttpReportsService(httpClient)` inside `createDefaultServices()`.
5. **Hook & Atomic UI** (`frontend/src/modules/reports/`):
   - Create `hooks/useReports.ts` reading `useServices().reportsService`.
   - Build `atoms/`, `molecules/`, `organisms/`, `skeletons/`, `mocks/`, `assets/`, `utils/`, and `templates/`.
6. **App Router Page** (`frontend/src/app/reports/page.tsx`):
   - Render the module template (`ReportsTemplate`).
7. **Tests** (`frontend/src/modules/reports/**/*.test.{ts,tsx}`):
   - Test `HttpReportsService` with `MockHttpClient` and UI components with `<AppProviders services={{ reportsService: ... }}>`.
