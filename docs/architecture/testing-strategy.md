# Estratégia de Testes e Qualidade de Código

## Backend (`backend/`)

- **Framework**: PHPUnit (`^11.5`) via `php artisan test` / `composer test`.
- **Testes Unitários** (`tests/Unit/`): testam Actions da camada Application e lógica de Domínio em isolamento utilizando dublês de contratos (ex.: `CheckSystemHealthActionTest` injetando uma implementação falsa de `HealthCheckerInterface`).
- **Testes de Feature** (`tests/Feature/`): validam endpoints HTTP ponta a ponta (`HealthCheckTest`), verificando payload JSON padronizado, resolução/sobrescrita no Service Container do Laravel, cabeçalhos CORS, respostas 404 e erros de validação 422.
- **Formatação**: Laravel Pint (`composer lint` / `composer lint:check`).
- **Análise Estática**: PHPStan + Larastan nível 6 (`composer analyse`).

## Frontend (`frontend/`)

- **Framework**: Vitest (`^5.1`) + `jsdom` + Testing Library (`@testing-library/react`, `@testing-library/jest-dom`).
- **Configuração e Infraestrutura**:
  - `environment.test.ts` valida regras de `getEnvironmentConfig()`.
  - `http-error.test.ts` valida normalização de erros HTTP (`timeout`, `network`, `validation`, `http`, `canceled`).
  - `pwa.config.test.ts` valida a geração do Web App Manifest (`buildWebAppManifest()`) e flags de ativação via ambiente (`resolvePwaConfig()`).
  - `service-worker-script.test.ts` valida estratégias de cache versionadas, fallback offline `/offline`, exclusões de segurança (`/api/`, `Authorization`), handler `SKIP_WAITING` e geração do worker de limpeza quando desabilitado.
- **Inversão de Dependência e Mocks**:
  - `service-provider.test.tsx` valida que `ServiceProvider` resolve `AxiosHttpClient` e `BrowserPwaService` por padrão e permite substituição por `MockHttpClient` e `MockPwaService` via `<AppProviders services={...}>`.
- **Componentes e Templates**:
  - `FloatingNavbar.test.tsx`, `FloatingTechnologies.test.tsx`, `TemplateWelcomeTemplate.test.tsx`, `PwaInstallBanner.test.tsx` e `OfflineFallbackTemplate.test.tsx` cobrem comportamento visual, acessibilidade, instalação PWA, estado offline/recuperação e atualização controlada.
- **Qualidade Estática**: ESLint (`yarn lint`), TypeScript `strict` (`yarn typecheck`) e build de produção (`yarn build`).
