# Styled Components com Next.js App Router

## Por que Tailwind CSS não é utilizado

O **Forge Lab** padroniza a estilização com **Styled Components** (`v6.x`), tokens tipados de tema e arquivos `*.styles.ts` co-localizados dentro da pasta de cada componente. Tailwind CSS não faz parte da stack.

## Configuração de SSR e Streaming

O Next.js App Router renderiza Server Components e realiza streaming de HTML por padrão. Para evitar FOUC (flash de conteúdo sem estilo) e erros de hidratação, o Styled Components é configurado em três pontos:

1. **Transformação do Compilador (`frontend/next.config.ts`)**:
   ```ts
   compiler: {
     styledComponents: true,
   }
   ```
   Gera IDs determinísticos e `displayName` consistentes via compilador SWC/Turbopack do Next.js.

2. **Registro de Folhas de Estilo (`frontend/src/app/registry.tsx`)**:
   Utiliza `ServerStyleSheet`, `StyleSheetManager` e `useServerInsertedHTML` de `next/navigation` para coletar regras CSS no servidor e injetá-las na resposta HTML.

3. **Tema, Estilos Globais e Providers (`frontend/src/app/providers.tsx` e `src/styles/`)**:
   - `src/styles/theme/tokens.ts` centraliza tokens de design (`colors`, `typography`, `spacing`, `radii`, `shadows`, `breakpoints`), reutilizados também pelo manifesto PWA (`pwa.config.ts`) e pelos componentes offline (`PwaOfflinePanel`, `PwaInstallBanner`).
   - `src/styles/styled.d.ts` estende `DefaultTheme` com `AppTheme` para autocompletar e verificação estrita de tipos.
   - `src/styles/global/GlobalStyle.ts` aplica reset e tipografia base.
   - `AppProviders` envolve a árvore com `ThemeProvider`, `GlobalStyle`, `ServiceProvider` e `PwaInstallBanner`.

## Regras para React 19 e Server/Client Components

- Todo arquivo que utiliza `styled.*`, `createGlobalStyle` ou `ThemeProvider` deve rodar em Client Component (`"use client"`).
- Utilize props transitórias prefixadas com `$` (ex.: `$tone`, `$squirclePath`, `$variant`) para que atributos visuais não sejam repassados ao DOM.
- Mantenha `NomeDoComponente.styles.ts` na pasta do próprio componente junto a `NomeDoComponente.tsx` e `index.ts`.
