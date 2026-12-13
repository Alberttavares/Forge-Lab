# Frontend — Forge Lab (Next.js + TypeScript + Styled Components)

Aplicação frontend em **Next.js 16 (App Router)** organizada em módulos com **Atomic Design**, registro SSR para **Styled Components**, infraestrutura **PWA** nativa e camada HTTP em **Axios** isolada por **Inversão de Dependência**.

## Pré-requisitos

- **Node.js** `^20.19.0 || ^22.12.0 || >=24.0.0` (validado em Node `v22.13.0`)
- **Yarn** `4.16.0` (gerenciado via Corepack no campo `packageManager`)

## Configuração inicial

```bash
corepack enable
yarn install
cp .env.example .env.local
```

> **Nota Linux / Docker:** se `/usr/local/bin/yarn` (`1.22.22`) estiver pré-instalado e conflitar com `"packageManager": "yarn@4.16.0"`, ative o Corepack removendo o symlink legado caso necessário:
>
> ```bash
> rm -f /usr/local/bin/yarn /usr/local/bin/yarnpkg
> corepack enable
> corepack prepare yarn@4.16.0 --activate
> ```

Defina `NEXT_PUBLIC_API_URL` em `.env.local` (ex.: `http://localhost:8000`). Opcionalmente, controle o PWA via `NEXT_PUBLIC_PWA_ENABLED=true` e `NEXT_PUBLIC_PWA_DEV=false`.

## Comandos

```bash
# Inicia servidor de desenvolvimento em http://localhost:3000
yarn dev

# Gera o build de produção (inclui /, /manifest.webmanifest, /sw.js e /offline)
yarn build

# Inicia o servidor de produção (recomendado para testar Service Worker e modo offline)
yarn start

# Executa ESLint
yarn lint

# Verifica tipagem TypeScript estrita
yarn typecheck

# Executa testes unitários e de componentes (Vitest + Testing Library)
yarn test

# Gera todos os ícones PWA/Apple/Favicon personalizados a partir de public/icons/source.svg (ou source.png)
yarn pwa:icons
```

## Destaques da Arquitetura

- **Sem Tailwind CSS:** toda a estilização utiliza `styled-components` com `StyledComponentsRegistry` (`src/app/registry.tsx`) e `compiler.styledComponents: true` (`next.config.ts`).
- **Inversão de Dependência (DIP):** módulos consomem `HttpClient` (`src/infrastructure/http/contracts/http-client.ts`) e `PwaServiceContract` (`src/modules/pwa/contracts/pwa-service.contract.ts`) injetados pelo `ServiceProvider` (`src/shared/services/service-provider.tsx`).
- **Suporte a PWA integrado:** rotas públicas organizadas no Route Group `src/app/(pwa)/` (`/manifest.webmanifest`, `/sw.js`, `/offline`, `/favicon.ico`, `/apple-touch-icon.png` e `/pwa-default-icons/*`), ícones customizáveis em `public/icons/` via `yarn pwa:icons` e módulo configurável em `src/modules/pwa/`. Veja os detalhes completos em [Infraestrutura PWA](../docs/architecture/pwa-architecture.md).
