# Infraestrutura PWA — Arquitetura e Guia de Uso (Forge Lab)

O frontend do **Forge Lab** (`Next.js 16.5.1` com **App Router** e **Turbopack**) possui uma infraestrutura completa, modular e desacoplada para **Progressive Web Apps (PWA)** isolada em `frontend/src/modules/pwa/`.

Toda a solução utiliza recursos nativos do Next.js App Router e da plataforma Web (sem plugins legados de Webpack), mantendo compatibilidade total com `next dev`, `next build` (Turbopack), TypeScript em modo `strict`, Styled Components e Inversão de Dependência (DIP).

---

## 1. Estrutura de diretórios

```text
frontend/
├── scripts/
│   └── generate-pwa-icons.mjs          # CLI `yarn pwa:icons` (gera PNGs Apple/Android/ICO de 1 arquivo fonte)
├── public/
│   └── icons/                          # Ícones personalizados (usados quando NEXT_PUBLIC_PWA_USE_DEFAULT_ICON=false)
│       ├── icon.svg                    # Ícone vetorial SVG para navegador
│       ├── favicon.ico                 # Favicon clássico multi-resolução (16x16, 32x32, 48x48)
│       ├── icon-192x192.png            # Ícone PNG padrão 192x192 (Android / Desktop)
│       ├── icon-512x512.png            # Ícone PNG 512x512 (splash e critérios de PWA)
│       ├── icon-maskable-512x512.png   # Ícone PNG adaptativo maskable 512x512
│       ├── apple-touch-icon.png        # Ícone PNG opaco 180x180 (iPhone)
│       ├── apple-touch-icon-167x167.png # Ícone PNG opaco 167x167 (iPad Pro)
│       └── apple-touch-icon-152x152.png # Ícone PNG opaco 152x152 (iPad / iPad Mini)
├── src/
│   ├── app/
│   │   ├── (pwa)/                      # Route Group agrupando todas as rotas públicas de PWA (sem alterar URLs)
│   │   │   ├── apple-touch-icon.png/
│   │   │   │   └── route.ts            # Endpoint raiz (/apple-touch-icon.png)
│   │   │   ├── favicon.ico/
│   │   │   │   └── route.ts            # Endpoint raiz (/favicon.ico)
│   │   │   ├── manifest.webmanifest/
│   │   │   │   └── route.ts            # Manifesto Web (/manifest.webmanifest)
│   │   │   ├── offline/
│   │   │   │   └── page.tsx            # Rota de fallback offline (/offline)
│   │   │   ├── pwa-default-icons/
│   │   │   │   └── [icon]/route.ts     # Endpoint unificado (/pwa-default-icons/icon.svg + *.png)
│   │   │   └── sw.js/
│   │   │       └── route.ts            # Service Worker (/sw.js) gerado a partir de pwaConfig
│   │   ├── layout.tsx                  # Metadados PWA dinâmicos (generateMetadata) e Viewport
│   │   └── providers.tsx               # Montagem do PwaInstallBanner dentro do ServiceProvider
│   └── modules/
│       └── pwa/
│           ├── index.ts                # Barrel público do módulo
│           ├── assets/
│           │   ├── LAB..svg            # Ícone padrão oficial do Forge Lab (1000x1000 viewBox, SVG)
│           │   └── default-icons/      # Versões PNG/ICO derivadas de LAB..svg (`yarn pwa:icons:default`)
│           ├── server/
│           │   └── static-icon-response.ts # Helpers de resposta HTTP estática para rotas em src/app/(pwa)/
│           ├── types/
│           │   └── pwa.types.ts        # Contratos de tipos (PwaConfig, PwaIconSet, PwaSnapshot)
│           ├── config/
│           │   ├── pwa.config.ts       # Fonte única de verdade (resolvePwaConfig, buildWebAppManifest, buildPwaMetadata)
│           │   └── pwa.config.test.ts
│           ├── contracts/
│           │   └── pwa-service.contract.ts   # Interface PwaServiceContract (DIP)
│           ├── services/
│           │   ├── browser-pwa.service.ts    # Implementação concreta usando APIs do navegador
│           │   ├── service-worker-script.ts  # Gerador puro do script /sw.js a partir de PwaConfig
│           │   └── service-worker-script.test.ts
│           ├── mocks/
│           │   └── mock-pwa.service.ts       # Mock determinístico para testes (Vitest)
│           ├── hooks/
│           │   ├── usePwaInstall.ts          # Hook para instalação (canInstall, promptInstall, iOS)
│           │   └── usePwaStatus.ts           # Hook para status online/offline e atualização
│           ├── atoms/
│           │   └── pwa-status-badge/
│           │       ├── PwaStatusBadge.tsx
│           │       ├── PwaStatusBadge.styles.ts
│           │       └── index.ts
│           ├── organisms/
│           │   ├── pwa-install-banner/
│           │   │   ├── PwaInstallBanner.tsx
│           │   │   ├── PwaInstallBanner.styles.ts
│           │   │   ├── PwaInstallBanner.test.tsx
│           │   │   └── index.ts
│           │   └── pwa-offline-panel/
│           │       ├── PwaOfflinePanel.tsx
│           │       ├── PwaOfflinePanel.styles.ts
│           │       └── index.ts
│           └── templates/
│               └── offline-fallback/
│                   ├── OfflineFallbackTemplate.tsx
│                   ├── OfflineFallbackTemplate.styles.ts
│                   ├── OfflineFallbackTemplate.test.tsx
│                   └── index.ts
└── next.config.ts                      # Headers HTTP de segurança e cache para /sw.js
```

---

## 2. Como a arquitetura funciona

### 2.1. Configuração centralizada (`pwa.config.ts`)

O arquivo `frontend/src/modules/pwa/config/pwa.config.ts` concentra todas as definições em `DEFAULT_PWA_CONFIG` e expõe `resolvePwaConfig()`, `getActivePwaIcons()`, `buildWebAppManifest()`, `buildPwaMetadata()` e `pwaConfig`.

Essa mesma configuração alimenta todos os entrypoints agrupados no Route Group `src/app/(pwa)/`:

- `src/app/(pwa)/manifest.webmanifest/route.ts` (geração do `/manifest.webmanifest`).
- `src/app/layout.tsx` (`generateMetadata()` e `generateViewport()` com título, descrição, `themeColor`, ícones ativos, `rel="apple-touch-icon"` em PNGs `180x180`/`167x167`/`152x152` e metadados `appleWebApp` + `apple-mobile-web-app-capable`).
- `src/app/(pwa)/pwa-default-icons/[icon]/route.ts` (entrega estática unificada de `LAB..svg` em `/pwa-default-icons/icon.svg` e dos PNGs derivados em `/pwa-default-icons/*.png`, delegada a `src/modules/pwa/server/static-icon-response.ts`).
- `src/app/(pwa)/apple-touch-icon.png/route.ts` e `src/app/(pwa)/favicon.ico/route.ts` (endpoints raiz sincronizados com `NEXT_PUBLIC_PWA_USE_DEFAULT_ICON` sem fallback silencioso quando `false`).
- `src/app/(pwa)/sw.js/route.ts` (geração do Service Worker `/sw.js` em `force-static`, pré-armazenando apenas os ícones ativos e sem duplicação de URLs ou versões).
- `src/app/(pwa)/offline/page.tsx` (rota `/offline` delegada ao `OfflineFallbackTemplate`).
- `BrowserPwaService` (escopo, chave de dispensa no `localStorage`, flag de desenvolvimento e intervalo de checagem de atualização).

### 2.2. Web App Manifest (`src/app/(pwa)/manifest.webmanifest/route.ts`)

O manifesto é servido em `/manifest.webmanifest` em `force-static` (`application/manifest+json; charset=utf-8`) com base em `buildWebAppManifest()`:

- `name` e `short_name`: `"Forge Lab"`
- `display`: `"standalone"`
- `start_url`: `"/"` e `scope`: `"/"`
- `orientation`: `"portrait-primary"`
- `background_color` e `theme_color` vinculados aos tokens em `src/styles/theme/tokens.ts`
- `icons`: resolvidos dinamicamente por `getActivePwaIcons()` a partir de `NEXT_PUBLIC_PWA_USE_DEFAULT_ICON` (SVG + PNGs `192x192`, `512x512` e `maskable` derivados de `LAB..svg` em `/pwa-default-icons/*` quando `true`, ou os ícones personalizados em `/icons/*` quando `false`).

### 2.3. Service Worker e Ciclo de Vida (`/sw.js` + `BrowserPwaService`)

O arquivo `/sw.js` é entregue via Route Handler (`src/app/sw.js/route.ts`) com cabeçalhos específicos configurados tanto na resposta quanto em `next.config.ts`:

- `Content-Type: application/javascript; charset=utf-8`
- `Cache-Control: no-cache, no-store, must-revalidate` (impede que o navegador sirva versões antigas do próprio `sw.js`)
- `Service-Worker-Allowed: /`
- `Content-Security-Policy: default-src 'self'; script-src 'self'`
- `X-Content-Type-Options: nosniff`

Ciclo de vida implementado:

1. **Instalação (`install`)**: pré-armazena obrigatoriamente a rota `/offline` e, de forma resiliente (`Promise.allSettled`), os demais itens de `offline.precacheUrls` no cache versionado `forge-lab-static-<version>`.
2. **Ativação (`activate`)**: remove todos os caches antigos cujo nome inicia com `forge-lab-` e não corresponde à versão atual (`config.version`), assumindo controle com `self.clients.claim()`.
3. **Atualização controlada**: por padrão (`skipWaitingOnInstall: false`), quando uma nova versão do Service Worker é detectada em `waiting`, `BrowserPwaService` sinaliza `updateAvailable: true` e exibe o aviso discreto no `PwaInstallBanner`. Ao clicar em **Atualizar**, a aplicação envia `{ type: "SKIP_WAITING" }` ao worker em espera e recarrega a aba quando `controllerchange` ocorre.
4. **Ambiente de desenvolvimento vs produção**: por padrão (`registerInDevelopment: false`), o Service Worker não é registrado em `next dev` para não interferir com Hot Module Replacement (HMR). Em produção (`next start` / build), o registro ocorre automaticamente quando `pwaConfig.enabled` é `true`.

### 2.4. Estratégias de Cache e Segurança

Durante o evento `fetch`, o Service Worker aplica políticas rígidas:

- **Bypass obrigatório (nunca armazena em Cache Storage):**
  - Requisições diferentes de `GET` (`POST`, `PUT`, `PATCH`, `DELETE`).
  - Requisições cross-origin (incluindo chamadas externas à API Laravel).
  - Requisições com header `Authorization`.
  - Rotas listadas em `cache.neverCachePathPrefixes` (`/api/`, `/sanctum/`, `/oauth/`, `/auth/`, `/_next/webpack-hmr`).
  - Os próprios arquivos `/sw.js` e `/manifest.webmanifest`.
- **Navegações HTML (`request.mode === "navigate"`) — `NetworkFirst` com fallback `/offline`:**
  - Tenta buscar a página atualizada na rede primeiro; caso tenha sucesso (`200 OK`), armazena em `forge-lab-pages-<version>`.
  - Sem conexão, tenta responder com a página previamente em cache ou entrega o fallback `/offline`.
- **Assets estáticos imutáveis (`/_next/static/`) — `CacheFirst`:**
  - Atende imediatamente do cache e só recorre à rede se ainda não estiver armazenado.
- **Imagens e ícones (`/icons/`, `.png`, `.svg`, `.webp`, `.ico`, `.woff2`) — `StaleWhileRevalidate`:**
  - Retorna imediatamente do cache quando disponível e revalida em segundo plano.

> A aplicação **não depende** da disponibilidade do Service Worker para funcionar. Navegadores sem suporte ou ambientes sem HTTPS operam normalmente sem falhas.

### 2.5. Instalação (Chromium/Android/Desktop e iOS) e Inversão de Dependência

- `PwaServiceContract` (`src/modules/pwa/contracts/pwa-service.contract.ts`) abstrai o acesso a `navigator.serviceWorker`, `beforeinstallprompt`, detecção de modo standalone, eventos `online`/`offline` e detecção de iOS Safari.
- `ServiceProvider` (`src/shared/services/service-provider.tsx`) injeta `BrowserPwaService` por padrão e permite substituí-lo por `MockPwaService` em testes unitários e de integração.
- Os hooks `usePwaInstall()` e `usePwaStatus()` consomem `useServices().pwaService` via `useSyncExternalStore`.
- Em **Android e Desktop (Chromium)**, o `BrowserPwaService` captura o evento `beforeinstallprompt` e disponibiliza `promptInstall()`.
- No **iOS (Safari)**, onde `beforeinstallprompt` não existe na plataforma Apple, o serviço identifica iOS/iPadOS Safari fora do modo standalone e habilita `isIosInstallable` para exibir orientação de uso de **Compartilhar → Adicionar à Tela de Início**.
- Para a **Tela de Início do iOS e iPadOS**, o Safari **não utiliza ícones do Web App Manifest** nem aceita `.svg` em `apple-touch-icon`: ele exige **PNGs opacos** (sem canal alfa transparente) declarados via `<link rel="apple-touch-icon">` nas resoluções específicas da Apple (**`180x180`** para iPhone, **`167x167`** para iPad Pro e **`152x152`** para iPad/iPad Mini), além de consultar `/apple-touch-icon.png` na raiz quando necessário.
- Além dos ícones, `buildPwaMetadata()` em `src/modules/pwa/config/pwa.config.ts` garante no `<head>` todos os metadados Apple sem duplicação:
  - `appleWebApp` do Next.js gera `<meta name="apple-mobile-web-app-title" content="Forge Lab">` (nome exibido abaixo do ícone na Tela de Início), `<meta name="apple-mobile-web-app-status-bar-style" content="default">` (aparência da barra de status no modo standalone) e `<meta name="mobile-web-app-capable" content="yes">`.
  - Como o Next.js 16 substituiu a emissão automática de `apple-mobile-web-app-capable` por `mobile-web-app-capable`, `buildPwaMetadata()` adiciona explicitamente `<meta name="apple-mobile-web-app-capable" content="yes">` via `other` quando `config.enabled` é `true`, garantindo compatibilidade total no Safari iOS/iPadOS.

---

## 3. Guia de utilização e personalização

### 3.1. Selecionar entre o ícone padrão do Forge Lab e ícones personalizados

A escolha do ícone do PWA é controlada globalmente pela variável de ambiente `NEXT_PUBLIC_PWA_USE_DEFAULT_ICON`, lida por `resolvePwaConfig()` em `frontend/src/modules/pwa/config/pwa.config.ts`.

| Valor de `NEXT_PUBLIC_PWA_USE_DEFAULT_ICON` | Comportamento aplicado | Ícones emitidos no Manifest e `<head>` | `apple-touch-icon` no iOS (`180x180`, `167x167`, `152x152` PNG) |
| --- | --- | --- | --- |
| `true` *(padrão / fallback seguro quando ausente ou inválido)* | Usa a identidade oficial do Forge Lab mantendo `LAB..svg` intacto | `/pwa-default-icons/icon.svg` (`LAB..svg`), `/pwa-default-icons/*.png` (`192x192`, `512x512`, `maskable`) e `/favicon.ico` | `/pwa-default-icons/apple-touch-icon.png`, `-167x167.png`, `-152x152.png` e `/apple-touch-icon.png` (derivados de `LAB..svg`) |
| `false` | Usa exclusivamente os ícones personalizados do usuário (sem fallback silencioso para o Forge Lab) | `/icons/icon.svg`, `/icons/icon-192x192.png`, `/icons/icon-512x512.png`, `/icons/icon-maskable-512x512.png` e `/favicon.ico` | `/icons/apple-touch-icon.png`, `-167x167.png`, `-152x152.png` e `/apple-touch-icon.png` (lidos de `frontend/public/icons/`) |

#### Troca rápida de ícone (comando automático `yarn pwa:icons`)

Para não precisar gerar manualmente cada resolução (iOS, iPadOS, Android, maskable e `.ico`), o projeto inclui o gerador automático em `frontend/scripts/generate-pwa-icons.mjs` usando `sharp`:

1. Coloque o ícone do seu projeto (SVG ou PNG em alta resolução, ex. `1024x1024`) dentro de `frontend/public/icons/` com o nome **`source.svg`** (ou **`source.png`**) — ou informe o caminho direto na linha de comando.
2. Execute no diretório `frontend/`:
   ```bash
   yarn pwa:icons
   # ou passando um arquivo específico e cor de fundo opaca para Apple/maskable:
   yarn pwa:icons ./caminho/do-meu-icone.svg --bg=#0B0C2A
   ```
   O comando gera automaticamente todos os 8 arquivos esperados em `frontend/public/icons/` (`icon.svg`, `favicon.ico`, `icon-192x192.png`, `icon-512x512.png`, `icon-maskable-512x512.png`, `apple-touch-icon.png`, `apple-touch-icon-167x167.png` e `apple-touch-icon-152x152.png`).
3. Ative os ícones personalizados em `frontend/.env.local` (e nas Environment Variables de produção):
   ```env
   NEXT_PUBLIC_PWA_USE_DEFAULT_ICON=false
   ```
4. *(Opcional)* Para alterar também o nome exibido abaixo do ícone no iPhone/Android, edite `app.name` e `app.shortName` em `frontend/src/modules/pwa/config/pwa.config.ts` e incremente `version`.
5. Rode `yarn build && yarn start` para validar em produção local.

> **Atualizando o ícone padrão do próprio template (`LAB..svg`):** se alterar `frontend/src/modules/pwa/assets/LAB..svg`, execute `yarn pwa:icons:default` dentro de `frontend/` para atualizar todos os arquivos derivados em `frontend/src/modules/pwa/assets/default-icons/`.

#### Como funciona em cada cenário e plataforma

1. **Com o ícone padrão ativado (`NEXT_PUBLIC_PWA_USE_DEFAULT_ICON=true`):**
   - O asset original permanece intacto em `frontend/src/modules/pwa/assets/LAB..svg` (`1000x1000` viewBox, SVG) e é servido em `/pwa-default-icons/icon.svg` via `src/app/(pwa)/pwa-default-icons/[icon]/route.ts`.
   - As representações PNG compatíveis com iOS, iPadOS e Android ficam em `frontend/src/modules/pwa/assets/default-icons/` (geradas por `yarn pwa:icons:default` a partir de `LAB..svg`) e são servidas sob o mesmo prefixo `/pwa-default-icons/*`:
     - `/pwa-default-icons/apple-touch-icon.png` — PNG opaco `180x180` (iPhone).
     - `/pwa-default-icons/apple-touch-icon-167x167.png` — PNG opaco `167x167` (iPad Pro).
     - `/pwa-default-icons/apple-touch-icon-152x152.png` — PNG opaco `152x152` (iPad / iPad Mini).
     - `/pwa-default-icons/icon-192x192.png` e `/pwa-default-icons/icon-512x512.png` — PNGs `any` para favicon e instalação PWA no Android/Desktop.
     - `/pwa-default-icons/icon-maskable-512x512.png` — PNG opaco `512x512` `maskable` com margem de segurança centralizada.
   - Os endpoints raiz `/apple-touch-icon.png` e `/favicon.ico` também entregam os binários padrão derivados de `LAB..svg`.

2. **Com ícones personalizados (`NEXT_PUBLIC_PWA_USE_DEFAULT_ICON=false`):**
   - Gerados via `yarn pwa:icons` (ou substituídos manualmente) em `frontend/public/icons/` preservando exatamente estes nomes e dimensões esperados por `CUSTOM_ICON_SET`:
     - `frontend/public/icons/icon.svg` — formato SVG vetorial (favicon do navegador).
     - `frontend/public/icons/favicon.ico` — formato ICO (`16x16`, `32x32`, `48x48`, servido em `/favicon.ico`).
     - `frontend/public/icons/icon-192x192.png` — formato PNG, dimensão `192x192`, `purpose: "any"` (Android / Desktop).
     - `frontend/public/icons/icon-512x512.png` — formato PNG, dimensão `512x512`, `purpose: "any"` (tela de splash e critérios de instalação).
     - `frontend/public/icons/icon-maskable-512x512.png` — formato PNG opaco, dimensão `512x512`, `purpose: "maskable"` (ícones adaptativos com área segura centralizada).
     - `frontend/public/icons/apple-touch-icon.png` — formato PNG opaco (sem canal alfa/transparência), dimensão `180x180` (iPhone).
     - `frontend/public/icons/apple-touch-icon-167x167.png` — formato PNG opaco, dimensão `167x167` (iPad Pro).
     - `frontend/public/icons/apple-touch-icon-152x152.png` — formato PNG opaco, dimensão `152x152` (iPad / iPad Mini).
   - `/manifest.webmanifest`, `<link rel="icon">`, `<link rel="apple-touch-icon">`, `/apple-touch-icon.png` e `/favicon.ico` passam a apontar exclusivamente para esses arquivos personalizados, **sem fallback silencioso** para a logomarca do Forge Lab.

#### Configuração no `.env.example`, local e produção

No arquivo `frontend/.env.example`, a variável já vem documentada com o valor padrão:

```env
NEXT_PUBLIC_PWA_USE_DEFAULT_ICON=true
```

- **Ambiente local (`frontend/.env.local`):** copie `.env.example` para `.env.local` e defina `NEXT_PUBLIC_PWA_USE_DEFAULT_ICON=false` quando quiser testar seus ícones personalizados em `frontend/public/icons/`. Como variáveis `NEXT_PUBLIC_*` são incorporadas no build estático de rotas `force-static` (`/manifest.webmanifest`, `/sw.js` e metadados), execute `yarn build && yarn start` após alterar a variável para validar o resultado final em produção local.
- **Ambiente de produção (Vercel, Docker, CI/CD):** configure `NEXT_PUBLIC_PWA_USE_DEFAULT_ICON` nas variáveis de ambiente de **build** e **runtime** da plataforma antes de rodar `yarn build`. Caso a variável não seja configurada ou receba um valor diferente de `"true"`/`"false"`, o parser aplica o fallback seguro `true` (ícone padrão do Forge Lab).

### 3.2. Personalizar nome, descrição e cores

Edite `DEFAULT_PWA_CONFIG` em `frontend/src/modules/pwa/config/pwa.config.ts`:

```ts
export const DEFAULT_PWA_CONFIG: PwaConfig = {
  enabled: true,
  registerInDevelopment: false,
  useDefaultIcon: true,
  version: "1.0.8", // Incremente ao publicar novas versoes de assets/offline
  app: {
    name: "Meu Produto",
    shortName: "Meu Produto",
    description: "Descrição do meu produto.",
    lang: "pt-BR",
    categories: ["productivity"],
  },
  display: {
    startUrl: "/",
    scope: "/",
    mode: "standalone",
    orientation: "portrait-primary",
    backgroundColor: themeTokens.colors.background,
    themeColor: themeTokens.colors.textPrimary,
  },
  // ...
};
```

### 3.3. Habilitar ou desabilitar o PWA

Sem remover nenhum arquivo ou dependência, utilize uma das duas formas:

1. **Via variável de ambiente (`frontend/.env.local`):**
   ```env
   NEXT_PUBLIC_PWA_ENABLED=false
   ```
2. **Diretamente na configuração (`frontend/src/modules/pwa/config/pwa.config.ts`):**
   Altere `enabled: false` em `DEFAULT_PWA_CONFIG`.

Quando desabilitado:

- `/manifest.webmanifest` retorna `{}`.
- `BrowserPwaService` não registra novos workers e remove eventuais registros anteriores.
- `/sw.js` emite um worker de limpeza que apaga caches `forge-lab-*` e se desregistra automaticamente.

Para testar o registro em desenvolvimento local (`yarn dev`), defina `NEXT_PUBLIC_PWA_DEV=true` no `.env.local`.

### 3.4. Configurar estratégias de cache e rotas offline

Em `frontend/src/modules/pwa/config/pwa.config.ts`:

- **Rotas disponíveis offline (`offline.precacheUrls`):** adicione ou remova rotas estáticas públicas que devam ser pré-armazenadas na instalação do Service Worker. Mantenha `offline.fallbackUrl: "/offline"`.
- **Regras de cache em runtime (`cache.runtimeRules`):** adicione objetos com `id`, `pathPrefix` e `strategy` (`"cache-first"`, `"network-first"`, `"stale-while-revalidate"` ou `"network-only"`).
- **Exclusões de segurança (`cache.neverCachePathPrefixes`):** mantenha prefixos privados, rotas de API (`/api/`) e autenticação fora do cache.

Sempre que alterar `precacheUrls`, o ícone ativo ou estratégias estruturais, incremente `version` (por exemplo, `"1.0.2"` → `"1.0.3"`) para que o ciclo `activate` limpe os caches da versão anterior.

### 3.5. Como criar um botão próprio de instalação

Qualquer módulo ou componente pode usar o hook `usePwaInstall()`:

```tsx
"use client";

import { usePwaInstall } from "@/modules/pwa";
import { Button } from "@/shared/components/Button";

export function CustomInstallButton() {
  const { canInstall, promptInstall } = usePwaInstall();

  if (!canInstall) {
    return null;
  }

  return <Button onClick={() => void promptInstall()}>Instalar aplicativo</Button>;
}
```

### 3.6. Como testar instalação e funcionamento offline localmente

Service Workers exigem **HTTPS** ou **`http://localhost`** (ambiente de build de produção):

```bash
cd frontend
yarn build
yarn start
```

1. Acesse `http://localhost:3000` em Chrome ou Edge.
2. Abra o **DevTools → Application**:
   - Em **Manifest**: confirme nome `"Forge Lab"`, `start_url: "/"`, `display: "standalone"` e os ícones correspondentes ao valor configurado em `NEXT_PUBLIC_PWA_USE_DEFAULT_ICON` (`/pwa-default-icons/*` quando `true`, ou `/icons/*` quando `false`).
   - Em **Service Workers**: verifique o arquivo `/sw.js` com status **`activated and is running`**.
   - Em **Cache Storage**: confirme os caches versionados (`forge-lab-static-1.0.3`, etc.) sem nenhuma entrada de `/api/`.
3. **Testar instalação (Desktop, Android e iOS):**
   - **Desktop / Android (Chrome/Edge):** clique no ícone de instalação na barra de endereços ou no banner flutuante quando `beforeinstallprompt` for disparado.
   - **iOS (Safari no iPhone):** abra a URL no Safari, toque em **Compartilhar → Adicionar à Tela de Início** e confirme o ícone `180x180` exibido antes de tocar em **Adicionar**.
   - **Atualizar uma instalação existente no iPhone (cache do iOS):** o iOS salva uma cópia estática do ícone e do WebClip no momento em que o app é adicionado à Tela de Início e não atualiza esse ícone apenas recarregando a aba. Para testar uma alteração de ícone em um iPhone onde o site já foi adicionado antes:
     1. Remova o atalho antigo da Tela de Início (**manter pressionado → Remover App**).
     2. Limpe os dados do site em **Ajustes → Safari → Avançado → Dados dos Sites** (remova a entrada do domínio).
     3. Reabra a URL em uma nova aba do Safari, aguarde o carregamento completo e adicione novamente à Tela de Início.
4. **Testar modo offline:** no DevTools → **Network** (ou **Application → Service Workers**), marque a opção **Offline**:
   - Recarregue `http://localhost:3000/`: a aplicação carregará do cache exibindo o aviso discreto `"Sem conexão"`.
   - Navegue para uma rota não visitada (ex.: `http://localhost:3000/rota-inexistente`): o Service Worker entregará o fallback `/offline` com o botão **Tentar novamente** e retorno para `/`.
   - Desmarque **Offline** e recarregue para validar a recuperação normal da conexão.

### 3.7. Solução de problemas comuns

- **O banner de instalação não aparece imediatamente no desktop:** navegadores Chromium só disparam `beforeinstallprompt` após critérios de engajamento/manifesto válido e nunca disparam caso o app já esteja instalado ou tenha sido dispensado (`forge_lab_pwa_install_dismissed` no `localStorage`).
- **Mudanças em `pwa.config.ts` ou `NEXT_PUBLIC_PWA_USE_DEFAULT_ICON` não refletem em `/manifest.webmanifest` ou `/sw.js` em produção:** lembre-se de executar `yarn build` novamente, pois os handlers em `src/app/(pwa)/` são gerados no build (`force-static`), e incremente `DEFAULT_PWA_CONFIG.version`.
- **Service Worker antigo preso no navegador durante testes locais:** no DevTools → **Application → Service Workers**, clique em **Unregister** e limpe **Storage → Clear site data**.

### 3.8. Requisitos para produção

1. Servir o frontend obrigatoriamente sobre **HTTPS** com certificado válido.
2. Garantir que o proxy reverso ou CDN não faça cache agressivo de `/sw.js` (preservar `Cache-Control: no-cache, no-store, must-revalidate`).
3. Garantir que `/manifest.webmanifest`, `/offline`, `/apple-touch-icon.png`, `/favicon.ico`, `/pwa-default-icons/*` e `/icons/*` retornem HTTP `200` sem redirecionamentos de autenticação.
4. Nunca incluir tokens, cookies de sessão ou dados privados em `precacheUrls` ou `runtimeRules`.
