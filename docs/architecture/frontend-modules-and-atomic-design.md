# Módulos Frontend e Atomic Design (Forge Lab)

## Organização de Diretórios

O frontend utiliza o **Next.js App Router** (`src/app/`) exclusivamente para roteamento, layouts, metadados/manifesto PWA e providers globais, enquanto as páginas de negócio/apresentação e capacidades modulares residem em `src/modules/`.

```text
frontend/
├── public/
│   └── icons/                  # Ícones estáticos e PWA servidos a partir da raiz
└── src/
    ├── app/                    # Entrypoints App Router (layout, page, Route Group (pwa)/, providers, registry)
    ├── config/                 # Validação de variáveis de ambiente e configuração runtime da API
    ├── infrastructure/         # Contrato HttpClient, adaptador AxiosHttpClient, HttpError e MockHttpClient
    ├── modules/                # Módulos funcionais organizados com Atomic Design e pasta por componente
    │   ├── template-welcome/   # Tela inicial de boas-vindas do Forge Lab
    │   └── pwa/                # Infraestrutura reutilizável de Progressive Web App
    │       ├── atoms/<comp>/
    │       ├── molecules/<comp>/
    │       ├── organisms/<comp>/
    │       ├── templates/<comp>/
    │       ├── config/
    │       ├── contracts/
    │       ├── hooks/
    │       ├── mocks/
    │       ├── services/
    │       ├── types/
    │       └── index.ts
    ├── shared/                 # Componentes verdadeiramente compartilhados (Button, FeedbackState, FloatingNavbar), constantes, tipos e ServiceProvider
    └── styles/                 # Tokens de tema, GlobalStyle e tipagem DefaultTheme do Styled Components
```

## Padrão de Pasta por Componente

Todo componente visual em `src/modules/<modulo>/` e `src/shared/components/` segue o padrão de agrupamento em pasta própria:

```text
atoms|molecules|organisms|templates/
└── nome-do-componente/
    ├── NomeDoComponente.tsx
    ├── NomeDoComponente.styles.ts
    ├── NomeDoComponente.test.tsx   # Quando houver testes do componente
    └── index.ts                    # Barrel público do componente
```

## Camadas do Atomic Design por Módulo

| Pasta | Responsabilidade |
| --- | --- |
| `atoms/` | Primitivos básicos e indivisíveis da interface com escopo no módulo. |
| `molecules/` | Composições focadas de átomos para uma função específica. |
| `organisms/` | Seções completas da interface combinando átomos, moléculas e hooks. |
| `templates/` | Estrutura de página que compõe os organismos sem lógica HTTP direta. |
| `hooks/` | Hooks React que consomem contratos injetados via `useServices()`. |
| `contracts/` e `services/` | Contratos (interfaces) e implementações concretas desacopladas da UI. |
| `config/` | Configurações centralizadas do módulo (ex.: `pwa.config.ts`). |
| `mocks/` | Fixtures e implementações falsas para testes unitários e de integração. |
| `types/` | Tipos e interfaces TypeScript exclusivos do módulo. |

## Regras de Fronteira Arquitetural

1. **Sem imports profundos entre módulos**: módulos não devem importar arquivos internos de outros módulos; utilize o barrel `index.ts` público ou promova código reutilizável para `src/shared/`.
2. **Camada `app/` enxuta**: arquivos em `src/app/` apenas conectam rotas, metadados, manifesto/SW e templates dos módulos.
3. **Inversão de Dependência (DIP)**: UI e hooks dependem de contratos (`HttpClient`, `PwaServiceContract`) fornecidos pelo `ServiceProvider` (`src/shared/services/service-provider.tsx`), permitindo troca por mocks (`MockHttpClient`, `MockPwaService`) nos testes.
4. **Responsabilidade de `src/shared/`**: armazena apenas componentes, constantes, tipos e serviços realmente compartilhados entre diferentes páginas e módulos.
