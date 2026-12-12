# Styled Components with Next.js App Router

## Why Tailwind CSS Is Not Used

This template standardizes styling on **Styled Components** (`v6.x`) with typed theme tokens and co-located `*.styles.ts` files. Tailwind CSS is intentionally excluded.

## SSR and Streaming Configuration

Next.js App Router renders Server Components and streams HTML by default. To prevent flash of unstyled content (FOUC) and hydration mismatches, Styled Components is configured in three places:

1. **Compiler Transform (`frontend/next.config.ts`)**:
   ```ts
   const nextConfig: NextConfig = {
     compiler: {
       styledComponents: true,
     },
   };
   ```
   This enables deterministic component IDs and SSR display names via the Next.js SWC compiler.

2. **Stylesheet Registry (`frontend/src/app/registry.tsx`)**:
   Uses `ServerStyleSheet`, `StyleSheetManager`, and `useServerInsertedHTML` from `next/navigation` to collect CSS rules during server rendering and flush them into the streamed HTML response.

3. **Theme & Global Styles (`frontend/src/app/providers.tsx` & `src/styles/`)**:
   - `src/styles/theme/tokens.ts` defines neutral design tokens (`colors`, `typography`, `spacing`, `radii`, `shadows`, `breakpoints`).
   - `src/styles/styled.d.ts` augments `styled-components`' `DefaultTheme` for full TypeScript autocomplete and strict checking.
   - `src/styles/global/GlobalStyle.ts` defines base CSS reset and typography rules.
   - `AppProviders` wraps the tree with `ThemeProvider`, `GlobalStyle`, and `ServiceProvider`.

## React 19 & Server/Client Component Rules

- Any file using `styled-components` (`styled.*`, `createGlobalStyle`, `ThemeProvider`) must run inside a Client Component boundary (`"use client"`).
- Prefix style-only props with `$` (transient props, e.g., `$variant`, `$status`) so React 19 does not forward unknown attributes to DOM nodes.
- Keep component styles co-located in `ComponentName.styles.ts` next to `ComponentName.tsx`.
