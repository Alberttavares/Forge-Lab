# Frontend Modules and Atomic Design

## Directory Layout

The frontend uses Next.js App Router (`src/app/`) purely for routing, layouts, and top-level providers, while application modules live under `src/modules/`.

```text
frontend/src/
├── app/                # Next.js App Router entrypoints (layout, page, providers, registry)
├── config/             # Environment variable validation and runtime config
├── infrastructure/     # Concrete HTTP client (Axios adapter), errors, and test mocks
├── modules/            # Feature/technical modules organized with Atomic Design
│   └── system-health/
│       ├── atoms/
│       ├── molecules/
│       ├── organisms/
│       ├── templates/
│       ├── hooks/
│       ├── services/
│       ├── mocks/
│       ├── skeletons/
│       ├── assets/
│       ├── utils/
│       └── types/
├── shared/             # Cross-module components, types, constants, and ServiceProvider
└── styles/             # Theme tokens, GlobalStyle, and Styled Components type augmentation
```

## `public/` vs Module `assets/`

- `public/` (`images/`, `icons/`, `fonts/`) holds static files served directly by URL from the Next.js root.
- `src/modules/<module>/assets/` holds module-owned visual assets (SVGs, icons, illustrations) imported directly by module components.

## Atomic Design Layers per Module

| Folder | Responsibility |
| --- | --- |
| `atoms/` | Basic, indivisible UI primitives specific to the module (e.g., `StatusBadge`). |
| `molecules/` | Small compositions of atoms with one focused job (e.g., `HealthStatusCard`). |
| `organisms/` | Complete interactive UI sections combining atoms, molecules, skeletons, and hooks (e.g., `HealthCheckPanel`). |
| `templates/` | Page-level structural layout composing organisms without business rules or HTTP calls (e.g., `SystemHealthTemplate`). |
| `hooks/` | React hooks managing UI state and calling injected service contracts. |
| `services/` | Service contracts and HTTP implementations depending only on `HttpClient`. |
| `mocks/` | Module fixtures and mock service factories for tests and isolated rendering. |
| `skeletons/` | Loading placeholders mirroring the layout of real components. |
| `assets/` | Visual assets scoped exclusively to the module. |
| `utils/` | Pure helper functions specific to the module. |
| `types/` | TypeScript types and interfaces scoped to the module. |

## Boundary Rules

1. **No cross-module deep imports**: A module must not import internal files from another module. Expose a public `index.ts` barrel or promote genuinely shared code to `src/shared/`.
2. **Keep `app/` thin**: Pages in `src/app/` import module templates and connect routes without duplicating UI or data-fetching logic.
3. **No `api/` or `schemas/` subfolders by default**: Service contracts and types belong in `services/` and `types/` unless a future project has a concrete justification.
4. **Reusable UI states**: Prefer explicit `idle` (empty), `loading` (with `skeletons/`), `success`, `error`, `validation`, and `disabled` states.
