# Guia de Contribuição

Obrigado pelo interesse em contribuir com este repositório. Este projeto é um template full stack reutilizável composto por duas aplicações independentes:

- `backend/`: API REST modular em PHP (`^8.2`) + Laravel (`^12.0`).
- `frontend/`: aplicação Next.js (`16.5.1` App Router) + React (`19.3.1`) + TypeScript (`strict`) + Styled Components (`^6.7.0`) + Axios (`^1.22.0`), gerenciada exclusivamente com **Yarn (`4.16.0`) via Corepack**.

Como se trata de um template genérico, as contribuições devem preservar sua neutralidade e evitar a inclusão de entidades de negócio específicas, credenciais ou regras de um produto particular.

---

## 1. Como fazer fork e clonar o repositório

1. Faça um **fork** deste repositório para a sua conta no GitHub.
2. **Clone** o seu fork localmente e adicione o repositório original como `upstream`:

   ```bash
   git clone https://github.com/<seu-usuario>/personal-project_template.git
   cd personal-project_template
   git remote add upstream https://github.com/<dono-original>/personal-project_template.git
   ```

---

## 2. Configuração do ambiente de desenvolvimento

### Pré-requisitos

- **PHP** `>= 8.2` (com extensões: `bcmath`, `ctype`, `fileinfo`, `json`, `mbstring`, `openssl`, `pdo`, `tokenizer`, `xml`)
- **Composer** `>= 2.2`
- **Node.js** `>= 22.12.0` (ou `^20.19.0`)
- **Corepack** habilitado (`corepack enable`) para **Yarn `4.16.0`**

> **Importante:** utilize sempre **Yarn** (`yarn`) para instalar dependências e executar scripts no frontend. **Não** utilize `npm` ou `pnpm`, e **não** gere arquivos `package-lock.json` ou `pnpm-lock.yaml`.

### Configuração do Backend (`backend/`)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan serve
```

### Configuração do Frontend (`frontend/`)

```bash
cd frontend
corepack enable
yarn install
cp .env.example .env.local
yarn dev
```

Em ambientes Linux/Docker onde `/usr/local/bin/yarn` (`1.22.22`) esteja pré-instalado e bloqueie `"packageManager": "yarn@4.16.0"`, remova o symlink antigo e ative o Corepack antes de instalar:

```bash
rm -f /usr/local/bin/yarn /usr/local/bin/yarnpkg
corepack enable
corepack prepare yarn@4.16.0 --activate
```

---

## 3. Criação de branches e padrão de commits

Antes de iniciar uma alteração, crie uma branch dedicada a partir da `main` atualizada:

```bash
git checkout main
git pull upstream main
git checkout -b feat/nome-da-alteracao
```

### Convenção de nomenclatura de branches

Utilize nomes curtos, em minúsculas, separados por hífen e com prefixo descritivo:

- `feat/<descricao-curta>` — nova capacidade ou melhoria no template
- `fix/<descricao-curta>` — correção de bug
- `docs/<descricao-curta>` — atualização ou criação de documentação
- `refactor/<descricao-curta>` — refatoração interna sem mudança de comportamento
- `test/<descricao-curta>` — adição ou ajuste de testes
- `chore/<descricao-curta>` — manutenção de ferramentas, CI ou dependências

### Padrão de mensagens de commit (Conventional Commits)

Siga a especificação [Conventional Commits](https://www.conventionalcommits.org/):

```text
<tipo>(<escopo-opcional>): <resumo curto no imperativo>
```

Exemplos:

- `feat(backend): add structured request context to API error logging`
- `fix(frontend): handle canceled requests in HttpError normalizer`
- `docs: clarify Corepack setup for Linux containers`
- `test(frontend): cover validation errors in HealthCheckPanel`

---

## 4. Execução de testes e verificações de qualidade

Antes de abrir um Pull Request, execute todas as verificações correspondentes às áreas alteradas.

### Backend (`backend/`)

```bash
cd backend
composer lint:check   # Verifica formatação com Laravel Pint
composer lint         # Formata o código com Laravel Pint (se necessário)
composer analyse      # Executa análise estática com Larastan / PHPStan (nível 6)
composer test         # Executa testes unitários e de feature com PHPUnit
```

### Frontend (`frontend/`)

```bash
cd frontend
yarn typecheck        # Verifica tipagem TypeScript em modo strict (tsc --noEmit)
yarn lint             # Executa ESLint (eslint-config-next)
yarn test             # Executa testes unitários e de componentes com Vitest + Testing Library
yarn build            # Valida o build de produção do Next.js
```

---

## 5. Boas práticas de código e arquitetura

### Backend (Monólito modular em Laravel)

- Organize as capacidades em `backend/app/Modules/<NomeDoModulo>/` seguindo uma separação pragmática de Clean Architecture:
  - `Domain/` — contratos (interfaces), value objects, entidades, enums e exceções de domínio (sem acoplamento com HTTP ou Eloquent sempre que possível).
  - `Application/` — actions/casos de uso, DTOs e queries que dependem de contratos do Domain.
  - `Infrastructure/` — implementações concretas (persistência, integrações externas, probes) e `ServiceProvider` do módulo registrado em `backend/bootstrap/providers.php`.
  - `Presentation/Http/` — controllers enxutos, classes `FormRequest` para validação e `JsonResource` para serialização, retornando respostas padronizadas via `App\Shared\Presentation\Http\Responses\ApiResponse`.
- Siga os namespaces PSR-4 (`App\Modules\...`, `App\Shared\...`).
- Evite classes vazias de preenchimento ou abstrações genéricas desnecessárias como `BaseController`, `BaseService` ou `BaseRepository`.
- Versione as rotas da API sob `/api/v1` em `backend/routes/api.php`.

### Frontend (Atomic Design + SOLID / DIP + Styled Components)

- Mantenha `frontend/src/app/` focado em rotas do App Router, layouts, `StyledComponentsRegistry` e `AppProviders`.
- Estruture módulos em `frontend/src/modules/<modulo>/` seguindo Atomic Design:
  - `atoms/`, `molecules/`, `organisms/`, `templates/`, `hooks/`, `services/`, `mocks/`, `skeletons/`, `assets/`, `utils/`, `types/`.
- Mantenha componentes compartilhados entre módulos em `frontend/src/shared/components/`, evitando duplicação ou importações diretas de arquivos internos entre módulos.
- Utilize **Styled Components** com arquivos `*.styles.ts` próximos aos componentes, tokens tipados em `src/styles/theme/` e props transitórias com prefixo `$` para compatibilidade com React 19. **Não** adicione Tailwind CSS.
- Respeite a **Inversão de Dependência (DIP)**:
  - Módulos, hooks e componentes **nunca** devem importar Axios diretamente.
  - Services devem depender do contrato `HttpClient` (`src/infrastructure/http/contracts/http-client.ts`), enquanto `AxiosHttpClient` fica encapsulado em `src/infrastructure/http/adapters/`.
  - A composição de dependências concretas deve permanecer centralizada em `src/shared/services/service-provider.tsx`.
  - Nos testes, substitua o transporte HTTP usando `MockHttpClient` (`src/infrastructure/mocks/mock-http-client.ts`) e `<AppProviders services={...}>`.

---

## 6. Abertura de Pull Request e critérios de aprovação

1. Envie sua branch para o seu fork e abra um Pull Request direcionado à branch `main`.
2. Descreva claramente **o que** foi alterado, **por que** a mudança é necessária e **como** foi validada.
3. Garanta que todos os checks de CI em `.github/workflows/ci.yml` passem:
   - **Backend (Laravel)**: `composer lint:check`, `composer analyse` e `composer test`.
   - **Frontend (Next.js)**: `yarn install --immutable`, `yarn typecheck`, `yarn lint`, `yarn test` e `yarn build`.

### Critérios esperados para aprovação

Um Pull Request estará apto para integração quando:

- Todos os testes, verificações de lint, análise estática, typecheck e build passarem sem asserções ignoradas ou enfraquecidas.
- As alterações permanecerem dentro do escopo proposto e preservarem o caráter genérico do template.
- Os lockfiles (`backend/composer.lock`, `frontend/yarn.lock`) forem atualizados apenas quando houver mudança real de dependências, sem introdução de `package-lock.json` ou `pnpm-lock.yaml`.
- Não houver segredos, credenciais reais ou arquivos `.env` versionados.
- A documentação (`README.md`, `docs/`) for atualizada caso comandos, variáveis de ambiente ou convenções arquiteturais sejam alterados.
