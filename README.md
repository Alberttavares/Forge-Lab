# Forge Lab (Laravel + Next.js)

O **Forge Lab** é um template full stack reutilizável composto por duas aplicações independentes no mesmo repositório:

- **`backend/`**: API REST em PHP + Laravel organizada como monólito modular (`Domain`, `Application`, `Infrastructure`, `Presentation`).
- **`frontend/`**: aplicação em Next.js (`App Router`) + React + TypeScript (`strict`) + Styled Components + Axios, organizada por módulos com **Atomic Design**, **Inversão de Dependência (DIP)** e suporte nativo e configurável a **Progressive Web App (PWA)**.

Nenhuma regra de negócio específica ou credencial é embutida no template. O repositório traz apenas o endpoint técnico de health check (`GET /api/v1/health`) e a tela modular de boas-vindas pronta para servir de base a novos projetos.

---

## 1. Stack e Versões Instaladas

### Backend (`backend/`)

| Tecnologia | Versão | Observações |
| --- | --- | --- |
| PHP | `8.2.23` (`^8.2`) | Baseline do ambiente |
| Laravel Framework | `12.77.0` (`^12.0`) | Linha estável mais recente compatível com PHP 8.2 |
| PHPUnit | `11.5.58` | Testes unitários e de feature |
| Laravel Pint | `1.30.4` | Verificação e formatação de código |
| Larastan / PHPStan | `3.16.0` / `2.4.0` | Análise estática (nível 6) |

### Frontend (`frontend/`)

| Tecnologia | Versão | Observações |
| --- | --- | --- |
| Node.js | `v22.13.0` | Runtime LTS |
| Yarn | `4.16.0` | Gerenciador padrão via Corepack (`yarn.lock`, `packageManager`) |
| Next.js | `16.5.1` | App Router + Turbopack (`compiler.styledComponents: true`) |
| React / React DOM | `19.3.1` | Server/Client components |
| TypeScript | `5.9.3` | Modo `strict` (alias `@/*` → `./src/*`) |
| Styled Components | `6.7.0` | Registro SSR (`ServerStyleSheet`) + tema tipado (sem Tailwind CSS) |
| Axios | `1.22.0` | Encapsulado atrás do contrato `HttpClient` |
| PWA Nativo | App Router | Manifesto (`/manifest.webmanifest`), Service Worker (`/sw.js`), modo offline (`/offline`) e instalação (`PwaServiceContract`) |
| Vitest | `5.1.2` | Testes unitários e de componentes com Testing Library |
| ESLint | `10.17.0` | `eslint-config-next` core-web-vitals + typescript |

---

## 2. Pré-requisitos

- PHP `>= 8.2` (extensões padrão do Laravel: `bcmath`, `ctype`, `fileinfo`, `json`, `mbstring`, `openssl`, `pdo`, `tokenizer`, `xml`)
- Composer `>= 2.2`
- Node.js `>= 22.12.0` (ou `^20.19.0`)
- Corepack habilitado (`corepack enable`) para Yarn `4.16.0`

---

## 3. Estrutura do Repositório

```text
.
├── backend/
│   ├── app/
│   │   ├── Modules/
│   │   │   └── System/              # Módulo técnico de health check e DI
│   │   │       ├── Application/
│   │   │       ├── Domain/
│   │   │       ├── Infrastructure/
│   │   │       └── Presentation/
│   │   ├── Shared/                  # Utilitários transversais (ex.: ApiResponse)
│   │   └── Providers/
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   ├── routes/
│   │   └── api.php                  # Rotas versionadas em /api/v1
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
│   │   └── icons/                   # Ícones personalizados SVG e PNG (192x192, 512x512, maskable, 180x180 iOS)
│   ├── src/
│   │   ├── app/                     # Next.js App Router (layout, page, (pwa)/, providers, registry)
│   │   ├── config/                  # Validação de variáveis de ambiente
│   │   ├── infrastructure/          # HttpClient, AxiosHttpClient, HttpError e MockHttpClient
│   │   ├── modules/
│   │   │   ├── template-welcome/    # Tela inicial de boas-vindas (Atomic Design)
│   │   │   └── pwa/                 # Infraestrutura modular de Progressive Web App (inclui assets/LAB..svg)
│   │   ├── shared/                  # UI compartilhada (Button, FeedbackState, FloatingNavbar), constantes e ServiceProvider
│   │   └── styles/                  # Tokens do tema, GlobalStyle e tipagem DefaultTheme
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
├── CONTRIBUTING.md
├── SECURITY.md
├── LICENSE
└── README.md
```

---

## 4. Instalação de Dependências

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

> **Nota Linux / Docker:** caso um `/usr/local/bin/yarn` (`1.22.22`) pré-instalado cause conflito com `"packageManager": "yarn@4.16.0"`, remova o symlink legado antes de ativar o Corepack:
>
> ```bash
> rm -f /usr/local/bin/yarn /usr/local/bin/yarnpkg
> corepack enable
> corepack prepare yarn@4.16.0 --activate
> ```

---

## 5. Configuração de Variáveis de Ambiente

### Backend (`backend/.env`)

```bash
cd backend
cp .env.example .env
php artisan key:generate
```

Principais variáveis em `backend/.env`:

- `APP_NAME="Forge Lab API"`
- `APP_URL=http://localhost:8000`
- `APP_VERSION=1.0.0`
- `FRONTEND_URL=http://localhost:3000`
- `CORS_ALLOWED_ORIGINS="${FRONTEND_URL}"` — lista de origens permitidas separadas por vírgula
- `CORS_SUPPORTS_CREDENTIALS=false` — habilite apenas quando utilizar autenticação baseada em cookies cross-origin
- `DB_CONNECTION=sqlite` (ou `mysql` / `pgsql`)

### Frontend (`frontend/.env.local`)

```bash
cd frontend
cp .env.example .env.local
```

Principais variáveis em `frontend/.env.local`:

- `NEXT_PUBLIC_API_URL=http://localhost:8000` — URL base da API Laravel. É validada sob demanda quando uma requisição HTTP é executada via `AxiosHttpClient` (com erro explícito caso ausente ou inválida), permitindo realizar `yarn build` e publicar apenas o frontend mesmo antes de configurar o backend. Em produção (ex.: Vercel), configure essa variável nas Environment Variables antes de consumir rotas da API.
- `NEXT_PUBLIC_API_TIMEOUT_MS=10000` — timeout em milissegundos (inteiro positivo)
- `NEXT_PUBLIC_API_WITH_CREDENTIALS=false` — compatível com a configuração de CORS do backend
- `NEXT_PUBLIC_PWA_ENABLED=true` — habilita ou desabilita o suporte a PWA sem alterar arquivos
- `NEXT_PUBLIC_PWA_DEV=false` — mantém o Service Worker desativado em `yarn dev` por padrão
- `NEXT_PUBLIC_PWA_USE_DEFAULT_ICON=true` — controla o ícone do PWA (`true` usa o ícone padrão em `frontend/src/modules/pwa/assets/LAB..svg`; `false` usa os ícones personalizados em `frontend/public/icons/`)

> Nunca armazene segredos, tokens privados ou credenciais internas em variáveis `NEXT_PUBLIC_*`.

---

## 6. Executando as Aplicações

Execute cada aplicação em seu próprio terminal:

### Iniciar Backend

```bash
cd backend
php artisan serve
# Disponível em http://127.0.0.1:8000
```

Teste o endpoint de health check diretamente:

```bash
curl -i http://127.0.0.1:8000/api/v1/health
```

### Iniciar Frontend

```bash
cd frontend
yarn dev
# Disponível em http://localhost:3000
```

Para validar o PWA completo (Service Worker, cache e modo offline) localmente em modo produção:

```bash
cd frontend
yarn build
yarn start
# Disponível em http://localhost:3000
```

---

## 7. Testes e Verificações de Qualidade

### Backend

```bash
cd backend
composer test        # Testes unitários e de feature (PHPUnit)
composer lint:check  # Verificação de estilo (Laravel Pint)
composer analyse     # Análise estática (PHPStan + Larastan nível 6)
```

### Frontend

```bash
cd frontend
yarn test            # Testes unitários e de componentes (Vitest + Testing Library)
yarn typecheck       # Verificação estrita TypeScript
yarn lint            # ESLint
yarn build           # Build de produção Next.js
```

---

## 8. Suporte a Progressive Web App (PWA)

O Forge Lab inclui infraestrutura PWA modular em `frontend/src/modules/pwa/`:

- **Configuração centralizada** em `src/modules/pwa/config/pwa.config.ts` (`resolvePwaConfig`, `pwaConfig`).
- **Seleção global de ícone** via `NEXT_PUBLIC_PWA_USE_DEFAULT_ICON`: usa `src/modules/pwa/assets/LAB..svg` (`/pwa-default-icons/icon.svg`) junto de suas versões PNG/ICO derivadas em `/pwa-default-icons/*` (inclui Apple `180x180`/`167x167`/`152x152`) quando `true` (padrão/fallback seguro), ou os ícones personalizados de `public/icons/` quando `false` (geráveis automaticamente via `yarn pwa:icons` a partir de `public/icons/source.svg` ou `source.png`).
- **Rotas agrupadas em `src/app/(pwa)/`**: `/manifest.webmanifest`, `/sw.js`, `/offline`, `/favicon.ico`, `/apple-touch-icon.png` e `/pwa-default-icons/*` ficam organizados em um único Route Group sem alterar URLs públicas.
- **Service Worker** em `/sw.js` (`src/app/sw.js/route.ts`) com estratégias de cache segmentadas (`NetworkFirst` em navegações com fallback `/offline`, `CacheFirst` para `/_next/static/`, `StaleWhileRevalidate` para ícones/imagens), limpeza automática de caches antigos e exclusão rigorosa de rotas de API (`/api/`, `/sanctum/`, `/auth/` e headers `Authorization`).
- **Fallback offline** em `/offline` (`src/app/offline/page.tsx`) com recuperação automática ao restabelecer a conexão.
- **Instalação desacoplada** via `PwaServiceContract` (`BrowserPwaService` / `MockPwaService`), hook `usePwaInstall()` e banner discreto `PwaInstallBanner` compatível com Chromium (Android/Desktop) e instruções específicas para Safari no iOS.

Consulte todos os detalhes de uso, personalização, desativação e requisitos de produção em [Infraestrutura PWA](docs/architecture/pwa-architecture.md).

---

## 9. Documentação Arquitetural

- [Arquitetura Modular Backend (Laravel)](docs/architecture/backend-modular-architecture.md)
- [Módulos Frontend e Atomic Design](docs/architecture/frontend-modules-and-atomic-design.md)
- [Infraestrutura PWA — Arquitetura e Guia de Uso](docs/architecture/pwa-architecture.md)
- [Styled Components com Next.js App Router](docs/architecture/styled-components-app-router.md)
- [Fluxo HTTP e Inversão de Dependência](docs/architecture/http-communication-flow.md)
- [Estratégia de Testes e Qualidade](docs/architecture/testing-strategy.md)
- [Guia: Adicionando uma Funcionalidade Ponta a Ponta](docs/guides/adding-a-feature-end-to-end.md)
- [Guia de Contribuição](CONTRIBUTING.md)
- [Política de Segurança](SECURITY.md)

---

## 10. Como Utilizar este Repositório em um Novo Projeto

### Opção A: GitHub Template

Clique em **Use this template** → **Create a new repository** no GitHub e clone o repositório recém-criado.

### Opção B: Clone Manual

```bash
git clone https://github.com/Alberttavares/Forge-Lab.git meu-novo-projeto
cd meu-novo-projeto
rm -rf .git
git init
```

Em seguida, atualize `LICENSE`, `README.md`, `backend/.env.example` (`APP_NAME`), `frontend/src/modules/pwa/config/pwa.config.ts` (`app`), gere seus ícones com `yarn pwa:icons` (colocando `frontend/public/icons/source.svg` ou `source.png` e definindo `NEXT_PUBLIC_PWA_USE_DEFAULT_ICON=false`) e ajuste `frontend/package.json` (`name`) conforme o seu projeto.

---

## 11. Checklist de Produção (Projetos Derivados)

Antes de publicar em produção um projeto derivado do Forge Lab:

- [ ] Definir o driver de banco de dados de produção (`mysql`, `pgsql`, etc.) e executar migrações.
- [ ] Configurar estratégia de autenticação e atualizar `CORS_SUPPORTS_CREDENTIALS` conforme necessário.
- [ ] Definir `APP_ENV=production`, `APP_DEBUG=false` e gerar uma `APP_KEY` segura.
- [ ] Restringir `CORS_ALLOWED_ORIGINS` exclusivamente às origens de produção do frontend.
- [ ] Configurar `NEXT_PUBLIC_API_URL` com a URL HTTPS da API de produção.
- [ ] Servir o frontend com HTTPS válido para habilitar o Service Worker e instalação PWA em produção.
- [ ] Verificar que todos os checks de CI (`composer.lock` e `yarn.lock`) passam sem erros.
