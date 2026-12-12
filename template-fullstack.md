# Prompt --- Criação de um template Full Stack reutilizável

> **Objetivo:** usar este documento como instrução para uma IA de
> desenvolvimento criar um repositório-template full stack. O
> repositório será clonado ou usado como GitHub Template sempre que um
> novo projeto começar.

## 1. Objetivo geral

Crie um template profissional, organizado, escalável e reutilizável para
projetos full stack. O template deve conter duas aplicações
independentes dentro do mesmo repositório:

-   `backend/`: PHP com Laravel.
-   `frontend/`: Next.js, React, TypeScript e Styled Components.

Este é um **template genérico**, não um sistema de condomínio nem uma
aplicação de negócio específica. Não crie funcionalidades de domínio,
cadastros, dashboards de negócio ou entidades que pressuponham qual será
o produto final.

O resultado deve ser um repositório funcional, com estrutura real,
dependências instaladas, configurações, arquivos de exemplo,
documentação e comandos para executar, testar e validar as aplicações.

Não entregue apenas uma explicação ou uma árvore de diretórios: crie os
arquivos e a implementação-base necessários.

## 2. Regras obrigatórias

1.  Antes de instalar dependências, consulte a documentação oficial e
    identifique as versões **estáveis mais recentes** e compatíveis de
    Laravel, PHP, Next.js, React, Node.js, TypeScript e Styled
    Components.
2.  Não use versões `canary`, `alpha`, `beta`, `rc`, `dev` ou outras
    prévias.
3.  Não fixe versões antigas por conveniência. Use as versões estáveis
    atuais, respeitando os requisitos de compatibilidade entre os
    frameworks.
4.  Registre no README as versões efetivamente utilizadas e os
    requisitos de ambiente.
5.  Gere e mantenha os lockfiles correspondentes.
6.  Não use Tailwind CSS. A estilização do frontend deve usar Styled
    Components.
7.  Não misture o código do backend com o frontend. Cada aplicação deve
    possuir suas próprias dependências, configurações, scripts e
    documentação de execução.
8.  Prefira uma arquitetura modular e simples, evitando abstrações
    desnecessárias, overengineering e dependências que não tenham uma
    finalidade clara.
9.  Use nomes de pastas e arquivos consistentes. Prefira nomes em inglês
    no código e nas pastas.
10. Não crie módulos de negócio fictícios. Exemplos de módulos na
    documentação devem ser claramente identificados como exemplos.

## 3. Estrutura da raiz do repositório

A raiz deve seguir uma organização semelhante a esta:

``` text
project-template/
├── backend/
├── frontend/
├── docs/
│   ├── architecture/
│   └── guides/
├── .editorconfig
├── .gitattributes
├── .gitignore
├── README.md
└── LICENSE
```

A pasta `docs/` deve explicar a arquitetura, decisões técnicas,
convenções e procedimentos de uso do template. Não duplique documentação
gerada automaticamente pelos frameworks sem necessidade.

Inclua arquivos de configuração de Git e editor adequados. O
`.gitignore` deve cobrir dependências, builds, caches, logs, arquivos
locais de ambiente e artefatos de IDE, sem ignorar arquivos de exemplo
como `.env.example`.

## 4. Backend --- PHP e Laravel

### 4.1 Stack e princípios

-   PHP na versão estável mais recente suportada pela versão estável
    mais recente do Laravel.
-   Laravel na versão estável mais recente.
-   Composer.
-   Banco de dados configurável por ambiente; não acople o template a um
    único provedor sem necessidade.
-   API REST preparada para ser consumida pelo frontend Next.js.
-   Validação, autorização, tratamento de erros, logs e testes seguindo
    os recursos oficiais do Laravel.
-   Código organizado por módulos/domínios, com separação pragmática de
    responsabilidades.

Consulte a documentação oficial do Laravel antes de definir a estrutura
final. Preserve os mecanismos e convenções nativos do framework sempre
que fizer sentido.

### 4.2 Arquitetura recomendada

Adote uma **arquitetura de monólito modular**, com princípios de Clean
Architecture aplicados de maneira pragmática.

A aplicação deve continuar sendo um único projeto Laravel, com deploy e
execução simples. Os módulos devem separar responsabilidades e reduzir
acoplamento, sem transformar o projeto em microsserviços.

A organização interna de cada módulo deve separar, quando necessário:

-   **Domain:** regras e conceitos centrais do domínio, contratos e
    exceções de domínio. Não deve depender de HTTP, banco ou framework
    quando isso puder ser evitado.
-   **Application:** casos de uso, ações, comandos/consultas e
    coordenação do fluxo da aplicação.
-   **Infrastructure:** implementações técnicas, persistência,
    integrações externas e adaptadores.
-   **Presentation:** entrada e saída da aplicação, principalmente
    controllers, Form Requests e API Resources.

Não crie classes vazias apenas para preencher pastas. Estruture os
diretórios-base e documente quando cada camada deve ser utilizada. Em
módulos pequenos, permita uma implementação mais simples sem obrigar a
criação de todas as camadas.

### 4.3 Exemplo de estrutura do backend

Use a estrutura nativa do Laravel como base e acrescente a organização
modular dentro de `app/Modules/`:

``` text
backend/
├── app/
│   ├── Modules/
│   │   └── Example/
│   │       ├── Domain/
│   │       │   ├── Entities/
│   │       │   ├── ValueObjects/
│   │       │   ├── Enums/
│   │       │   ├── Contracts/
│   │       │   └── Exceptions/
│   │       │
│   │       ├── Application/
│   │       │   ├── Actions/
│   │       │   ├── DTOs/
│   │       │   ├── Queries/
│   │       │   └── Services/
│   │       │
│   │       ├── Infrastructure/
│   │       │   ├── Persistence/
│   │       │   │   ├── Eloquent/
│   │       │   │   └── Repositories/
│   │       │   └── Integrations/
│   │       │
│   │       └── Presentation/
│   │           └── Http/
│   │               ├── Controllers/
│   │               ├── Requests/
│   │               └── Resources/
│   │
│   ├── Shared/
│   │   ├── Domain/
│   │   ├── Application/
│   │   └── Infrastructure/
│   │
│   └── Providers/
│
├── bootstrap/
├── config/
├── database/
│   ├── factories/
│   ├── migrations/
│   └── seeders/
├── routes/
│   ├── api.php
│   └── console.php
├── storage/
├── tests/
│   ├── Feature/
│   └── Unit/
├── .env.example
├── artisan
├── composer.json
└── README.md
```

A estrutura é uma referência arquitetural: adapte-a à versão atual do
Laravel e à estrutura gerada oficialmente pelo instalador. Não remova
diretórios ou arquivos necessários ao funcionamento do framework.

### 4.4 Responsabilidades e fluxo

Adote um fluxo de dependências claro:

``` text
HTTP Request
    ↓
Controller
    ↓
Application Action / Use Case
    ↓
Domain rules + Contracts
    ↓
Infrastructure implementation
    ↓
Database / External service
```

Diretrizes:

-   Controllers devem ser finos: receber a requisição, delegar o caso de
    uso e devolver a resposta.
-   Form Requests devem concentrar validação de entrada HTTP.
-   API Resources devem padronizar a serialização das respostas.
-   Policies e Gates devem concentrar autorização.
-   Actions/Use Cases devem representar operações relevantes da
    aplicação.
-   Regras de domínio não devem ficar espalhadas em controllers.
-   Repositories só devem ser criados quando agregarem valor real; não
    crie uma camada de repository genérica para apenas repetir o
    Eloquent.
-   Use transações quando uma operação exigir consistência entre
    múltiplas alterações.
-   Use o Service Container e injeção de dependências do Laravel.
-   Aplique inversão de dependência também no backend: camadas de
    Application e Domain devem depender de contratos, não de
    implementações concretas de Infrastructure.
-   Registre bindings entre interfaces/contratos e implementações no
    Service Container por meio de Service Providers organizados.
-   Demonstre a resolução automática de dependências em um caso técnico
    mínimo, sem criar abstrações genéricas desnecessárias.
-   Integrações externas devem ficar isoladas atrás de
    adaptadores/contratos quando isso trouxer desacoplamento útil.
-   Não crie um `BaseController`, `BaseRepository`, `BaseService` ou
    abstração genérica sem necessidade concreta.

Documente as convenções de namespaces e autoload PSR-4 para os módulos.

### 4.5 API e qualidade

Prepare o backend para expor uma API versionável, preferencialmente com
prefixo `/api/v1` quando aplicável.

Inclua:

-   Respostas JSON consistentes.
-   Tratamento centralizado de exceções e erros de validação.
-   Paginação para endpoints de listagem, quando houver endpoints.
-   CORS configurável por ambiente.
-   Configuração segura de variáveis de ambiente.
-   Health check simples, sem expor informações sensíveis.
-   Logs estruturados usando os recursos do Laravel.
-   Testes unitários e de feature.
-   Formatação e análise estática compatíveis com a stack escolhida, se
    adotadas, com comandos documentados.

Não crie endpoints ou recursos de negócio fictícios. Pode existir apenas
uma rota técnica de health check para validar a inicialização.

## 5. Frontend --- Next.js, React, TypeScript e Styled Components

### 5.1 Stack e princípios

-   Next.js na versão estável mais recente, usando App Router.
-   React na versão estável mais recente compatível com Next.js.
-   TypeScript em modo strict.
-   Styled Components na versão estável compatível com React e Next.js.
-   Node.js em versão LTS compatível com as ferramentas.
-   Gerenciador de pacotes escolhido e padronizado no repositório
    (preferencialmente pnpm, se compatível com o ambiente).

**Não instalar nem configurar Tailwind CSS.** Não utilizar classes
utilitárias de Tailwind em nenhum componente.

A integração do Styled Components com o App Router deve seguir a
documentação oficial atual do Next.js e do Styled Components, incluindo
o registry/SSR necessário para evitar perda ou inconsistência de estilos
durante a renderização.

### 5.2 Organização geral

Mantenha a pasta `app/` para rotas, layouts e convenções do Next.js. O
código funcional dos módulos deve ficar separado em `src/modules/`.

Estrutura de referência:

``` text
frontend/
├── public/
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── providers.tsx
│   │   └── globals.ts
│   │
│   ├── modules/
│   │   └── example/
│   │       ├── atoms/
│   │       ├── molecules/
│   │       ├── organisms/
│   │       ├── templates/
│   │       ├── hooks/
│   │       ├── services/
│   │       ├── mocks/
│   │       ├── skeletons/
│   │       ├── assets/
│   │       ├── utils/
│   │       └── types/
│   │
│   ├── shared/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── types/
│   │   └── constants/
│   │
│   ├── infrastructure/
│   │   ├── http/
│   │   └── mocks/
│   │
│   ├── styles/
│   │   ├── theme/
│   │   ├── global/
│   │   └── styled.d.ts
│   │
│   └── config/
│
├── .env.example
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

A pasta `public/` é reservada a arquivos servidos publicamente pelo
Next.js por URL. A pasta `assets/` dentro de cada módulo é destinada a
recursos visuais pertencentes àquele módulo, como imagens, ícones e
ilustrações importados pelo código. Não confunda os dois usos.

### 5.3 Atomic Design por módulo

Cada módulo deve seguir a organização abaixo:

  -----------------------------------------------------------------------
  Pasta                               Responsabilidade
  ----------------------------------- -----------------------------------
  `atoms/`                            Componentes básicos e indivisíveis,
                                      como botões, inputs, labels, ícones
                                      e pequenos elementos visuais.

  `molecules/`                        Combinações de atoms que formam
                                      componentes menores com uma
                                      responsabilidade específica.

  `organisms/`                        Blocos de interface mais completos,
                                      compostos por atoms e molecules.

  `templates/`                        Composição e estrutura de uma tela,
                                      definindo regiões e posicionamento
                                      dos organismos.

  `hooks/`                            Hooks React reutilizáveis dentro do
                                      módulo.

  `services/`                         Operações e coordenação de
                                      dados/regras da camada de frontend
                                      do módulo.

  `mocks/`                            Dados fictícios e comportamentos
                                      simulados específicos do módulo.

  `skeletons/`                        Componentes de carregamento que
                                      reproduzem a estrutura visual dos
                                      componentes reais.

  `assets/`                           Imagens, ícones, ilustrações e
                                      demais recursos visuais exclusivos
                                      do módulo.

  `utils/`                            Funções utilitárias específicas do
                                      módulo.

  `types/`                            Tipos e interfaces TypeScript
                                      específicos do módulo.
  -----------------------------------------------------------------------

Não adicionar pastas `api/` ou `schemas/` dentro de cada módulo por
padrão. Caso um projeto futuro realmente precise delas, sua inclusão
deve ser justificada pela necessidade concreta.

O template deve conter a estrutura-base e um módulo demonstrativo
pequeno, sem domínio de negócio, para mostrar como os arquivos se
relacionam. Evite criar dezenas de componentes de demonstração.

### 5.4 Regras de Atomic Design

-   Um componente deve ficar no nível mais adequado à sua
    responsabilidade.
-   Evite transformar qualquer JSX em um atom sem necessidade.
-   Componentes compartilhados por vários módulos devem ficar em
    `shared/components/`, e não ser copiados entre módulos.
-   Componentes específicos devem permanecer dentro do módulo
    proprietário.
-   Um módulo não deve importar diretamente arquivos internos de outro
    módulo. Quando houver compartilhamento legítimo, exponha uma
    interface pública clara ou mova o componente/utilitário para
    `shared/`.
-   Templates organizam a tela; não devem concentrar regras de negócio
    ou chamadas HTTP.
-   A pasta `app/` deve importar os templates e conectar as rotas, sem
    duplicar a implementação dos componentes.
-   Use nomes claros e consistentes para componentes, arquivos e
    exports.

### 5.5 Styled Components

Configure Styled Components corretamente para Next.js App Router:

-   Registry de estilos compatível com SSR e streaming.
-   Configuração do compilador do Next.js para Styled Components,
    conforme documentação da versão utilizada.
-   ThemeProvider no ponto adequado da árvore.
-   Tema tipado com TypeScript.
-   Tokens centralizados para cores, tipografia, espaçamentos, bordas,
    sombras e breakpoints.
-   Estilos globais em local próprio.
-   Estilos de componentes próximos aos componentes que os utilizam,
    preferencialmente em arquivos `styles.ts` ou `*.styles.ts`.
-   Evitar CSS global para estilos que pertencem a componentes
    específicos.
-   Garantir que não haja flash de conteúdo sem estilo ou divergência de
    hidratação.

Crie um tema inicial neutro e genérico, sem impor a identidade visual de
um produto específico.

### 5.6 Hooks, services e comunicação HTTP

Implemente desde o início uma infraestrutura HTTP completa e funcional
entre frontend e backend. Não deixe apenas uma configuração ilustrativa
ou um exemplo de Axios isolado: a pessoa que utilizar o template deve
conseguir começar a desenvolver funcionalidades criando os módulos,
contratos, services, rotas e controllers necessários, sem precisar
montar novamente a integração entre as aplicações.

Separe as responsabilidades:

-   `hooks/`: hooks React do módulo, incluindo composição de estado e
    integração com a interface.
-   `services/`: casos de consumo/orquestração de dados do módulo. Os
    componentes e hooks devem consumir contratos de serviço, e não
    instanciar ou configurar Axios diretamente.
-   `infrastructure/http/`: implementação concreta do transporte HTTP,
    configuração central do Axios, interceptors quando necessários,
    base URL, timeout, serialização, tratamento transversal e adaptação
    de respostas/erros.
-   `mocks/`: simulações específicas dos módulos.
-   `infrastructure/mocks/`: configuração global e inicialização da
    infraestrutura de mocks.

#### Inversão de dependência no frontend

Aplique Dependency Inversion de forma explícita e pragmática:

1. Defina contratos/interfaces de cliente HTTP e, quando fizer sentido,
   contratos de serviços próximos à camada que os consome.
2. Implemente esses contratos usando Axios em
   `infrastructure/http/`. O restante da aplicação deve depender das
   interfaces, não da implementação concreta.
3. Crie uma composição central (composition root) responsável por
   instanciar o Axios, adaptadores e serviços e disponibilizá-los à
   aplicação por meio de providers/contexto ou mecanismo equivalente
   compatível com Next.js.
4. Permita substituir a implementação real por mocks ou fakes em testes,
   sem alterar componentes ou hooks.
5. Evite service locator global, singletons mutáveis e dependências
   escondidas. Prefira injeção explícita e uma composição simples.
6. Não introduza um container de DI complexo no frontend se interfaces,
   factories e providers forem suficientes.

O Axios deve ficar encapsulado em um adaptador. Por exemplo, um contrato
`HttpClient` pode expor métodos tipados `get`, `post`, `put`, `patch` e
`delete`, enquanto uma implementação `AxiosHttpClient` traduz essas
chamadas para Axios. Ajuste os nomes e assinaturas à solução escolhida,
mantendo tipos genéricos para respostas e parâmetros.

#### Estrutura sugerida da infraestrutura HTTP

Adapte os nomes se a arquitetura final justificar, mas implemente
responsabilidades equivalentes:

```text
src/
├── infrastructure/
│   └── http/
│       ├── contracts/
│       │   └── http-client.ts
│       ├── adapters/
│       │   └── axios-http-client.ts
│       ├── config/
│       │   └── http-config.ts
│       ├── errors/
│       │   └── http-error.ts
│       └── index.ts
├── shared/
│   └── services/
│       └── service-provider.tsx
└── config/
    └── environment.ts
```

A estrutura acima é uma referência, não uma obrigação de criar arquivos
vazios. Cada arquivo criado deve ter responsabilidade real, código
funcional e testes quando aplicável.

#### Configuração e comportamento do cliente HTTP

-   Instale Axios como dependência do frontend e registre a versão no
    lockfile.
-   Configure a URL base por variável de ambiente, por exemplo
    `NEXT_PUBLIC_API_URL`, validando sua presença e documentando o valor
    esperado. Não inclua URL de produção fixa.
-   Configure timeout razoável e headers padrão apropriados.
-   Centralize interceptors apenas para comportamentos transversais
    realmente necessários. Não implemente refresh token ou autenticação
    fictícia.
-   Normalize erros HTTP e de rede em um formato tipado e previsível,
    preservando status, mensagem segura e detalhes de validação que
    possam ser exibidos pela interface.
-   Não exponha tokens, stack traces, headers sensíveis ou dados internos
    do backend em mensagens destinadas ao usuário.
-   Permita configurar `withCredentials` conforme a estratégia de
    autenticação adotada pelo projeto, sem habilitá-lo indiscriminadamente.
-   Diferencie erros de rede, timeout, respostas HTTP de erro e erros
    inesperados.
-   Não acople o cliente HTTP ao React: ele deve poder ser utilizado em
    services e testes sem depender de hooks.
-   Respeite as fronteiras Server Components/Client Components do Next.js.
    Não acesse APIs do navegador em módulos executados no servidor e não
    exponha segredos em variáveis públicas.
-   Não faça chamadas HTTP durante a inicialização global apenas para
    demonstrar a conexão.

#### Demonstração mínima

Crie um exemplo técnico pequeno, sem domínio de negócio, que prove a
integração ponta a ponta:

-   Um endpoint técnico de health check no Laravel.
-   Um contrato/service no frontend que consulte esse endpoint usando a
    abstração HTTP injetada.
-   Uma demonstração mínima de consumo no frontend, com estados de
    carregamento, sucesso e erro, sem transformar isso em dashboard ou
    funcionalidade de produto.
-   Um teste que substitua o cliente HTTP por um mock/fake, comprovando
    que o service não depende diretamente do Axios.
-   Um teste de integração/feature no backend para o health check.

Não criar uma pasta `api/` em cada módulo. Se o projeto precisar
futuramente de uma separação explícita de endpoints, essa decisão poderá
ser adicionada com justificativa.

A interface não deve depender diretamente de detalhes de implementação
do Axios. Centralize a configuração HTTP e mantenha a lógica de consumo
organizada.

### 5.7 Estados de interface

O template deve demonstrar padrões reutilizáveis para:

-   Loading.
-   Skeleton.
-   Empty state.
-   Error state.
-   Feedback de sucesso.
-   Feedback de validação.
-   Desabilitado.
-   Responsividade.

Os skeletons devem acompanhar a estrutura dos componentes reais e ficar
em `skeletons/` dentro do módulo correspondente quando forem específicos
daquele módulo. Skeletons realmente genéricos podem ficar em
`shared/components/`.

## 6. Integração entre frontend e backend

Entregue a conexão entre as duas aplicações já implementada e validada.
O objetivo é que, ao iniciar um projeto derivado do template, a pessoa
não precise configurar Axios, URL base, CORS, contratos HTTP, tratamento
de erros ou injeção de dependências novamente. Ela deverá poder
concentrar o trabalho na criação dos módulos, endpoints/rotas,
controllers, casos de uso e services específicos do novo produto.

### 6.1 Backend Laravel

-   Disponibilize uma API REST com prefixo/versionamento coerente, como
    `/api/v1`.
-   Configure o roteamento da API e um endpoint técnico de health check.
-   Configure CORS para aceitar a origem do frontend por variável de
    ambiente, com valores de desenvolvimento documentados e sem liberar
    origens indiscriminadamente em produção.
-   Configure respostas JSON e tratamento consistente de erros,
    incluindo validação.
-   Use Form Requests, API Resources e o mecanismo de injeção do Laravel
    conforme a responsabilidade de cada endpoint.
-   Registre bindings de contratos no Service Container quando houver
    implementação correspondente.
-   Não crie controllers, rotas ou entidades de negócio fictícias.

### 6.2 Frontend Axios e contratos

-   Axios deve ser instalado e configurado centralmente em
    `infrastructure/http/`.
-   A URL base deve vir de variável de ambiente e ser validada.
-   O Axios deve ser encapsulado por um adaptador que implemente um
    contrato HTTP.
-   Services e módulos devem depender de interfaces/contratos, nunca
    importar a instância Axios diretamente.
-   A composição de dependências deve acontecer em um único ponto
    explícito e ser disponibilizada de forma compatível com o ciclo de
    vida do Next.js.
-   Deve ser possível trocar a implementação HTTP por mocks em testes.
-   Erros e respostas devem possuir tipos compartilhados dentro do
    frontend, sem tentar compartilhar código executável com o backend.
-   A configuração deve funcionar tanto nos contextos de execução
    suportados pelo Next.js quanto nos limites entre Server e Client
    Components. Documente claramente onde cada service pode ser usado.

### 6.3 Contrato de comunicação

Documente o padrão esperado para endpoints e respostas. Defina um
formato consistente de sucesso e erro, incluindo erros de validação,
sem impor DTOs de negócio. Mantenha o contrato simples e alinhado ao
Laravel.

Documente exemplos de como adicionar uma nova funcionalidade:

1. Criar rota e controller no Laravel.
2. Criar Form Request e API Resource quando necessários.
3. Criar caso de uso e contrato no backend quando a regra justificar.
4. Registrar a implementação do contrato no Service Container.
5. Criar tipos e service no módulo correspondente do frontend.
6. Consumir o service por hook/componente, recebendo as dependências por
   injeção e sem importar Axios diretamente.
7. Adicionar testes substituindo as dependências por mocks/fakes.

As aplicações devem continuar independentes, conectadas apenas por
HTTP/JSON. Não compartilhar código PHP e TypeScript diretamente.

Não escolher antecipadamente um provedor de autenticação, banco,
armazenamento ou serviço externo que não foi solicitado. Deixar pontos
de integração configuráveis e explicar as decisões pendentes. Não
implementar autenticação fictícia ou mecanismo de segurança incompleto
como se fosse pronto para produção, nem armazenar segredos no frontend.

## 7. Testes, qualidade e automação

Configure uma base mínima e funcional de qualidade para as duas
aplicações.

### Backend

-   Testes de unidade e feature usando a ferramenta oficialmente
    suportada e compatível com a versão instalada do Laravel.
-   Comando simples para executar todos os testes.
-   Lint/format e análise estática, se adotados, com configuração real e
    documentada.

### Frontend

-   Testes unitários/de componentes com ferramentas compatíveis com a
    versão instalada do React e Next.js.
-   Testes de lint e TypeScript.
-   Comandos de desenvolvimento, build, lint, typecheck e testes.
-   Configuração de aliases de importação, preferencialmente `@/*`.
-   Não adicionar bibliotecas redundantes para resolver a mesma
    finalidade.

### CI

Se criar GitHub Actions, inclua workflows simples para instalar
dependências com lockfile, executar verificações estáticas e testes. Não
inclua deploy automático nem segredos de exemplo.

## 8. Variáveis de ambiente e segurança

-   Criar `.env.example` para backend e frontend.
-   Não versionar `.env` real, tokens, senhas, chaves privadas ou
    credenciais.
-   Validar variáveis obrigatórias no início da aplicação, com mensagens
    claras.
-   No frontend, somente variáveis explicitamente públicas podem usar o
    prefixo público do Next.js.
-   Configurar CORS de forma restritiva por ambiente.
-   Não desabilitar CSRF, validação, autenticação ou autorização para
    facilitar o desenvolvimento.
-   Não incluir credenciais reais em fixtures ou mocks.
-   Documentar quais valores precisam ser preenchidos para executar o
    projeto.

## 9. Documentação obrigatória

Crie um README na raiz com:

1.  Objetivo do template.
2.  Stack e versões instaladas.
3.  Pré-requisitos.
4.  Estrutura do repositório.
5.  Como instalar dependências.
6.  Como configurar os ambientes.
7.  Como iniciar frontend e backend.
8.  Como executar testes e verificações.
9.  Como criar um novo módulo no frontend.
10. Como criar um novo módulo no backend.
11. Convenções de código e arquitetura.
12. Como usar o repositório como GitHub Template ou cloná-lo para um
    novo projeto.
13. Itens que cada projeto derivado deve revisar antes de produção.

Crie também documentação específica em `docs/architecture/` explicando:

-   Arquitetura modular do backend.
-   Organização por módulos no frontend.
-   Atomic Design.
-   Styled Components com Next.js App Router.
-   Fluxo de comunicação HTTP.
-   Estratégia de testes.

## 10. Critérios de aceite

Considere o template concluído somente quando:

-   [ ] A raiz possuir `backend/` e `frontend/` independentes.
-   [ ] O backend iniciar usando a versão estável atual do Laravel e PHP
    compatível.
-   [ ] O frontend iniciar usando Next.js, React e TypeScript em versões
    estáveis compatíveis.
-   [ ] Styled Components estiver integrado corretamente ao App Router,
    incluindo SSR.
-   [ ] Tailwind CSS não estiver instalado nem configurado.
-   [ ] A estrutura modular do frontend estiver criada e documentada.
-   [ ] Cada módulo demonstrativo possuir `atoms`, `molecules`,
    `organisms`, `templates`, `hooks`, `services`, `mocks`, `skeletons`,
    `assets`, `utils` e `types`.
-   [ ] A estrutura modular do backend estiver criada e documentada.
-   [ ] Houver um exemplo técnico mínimo que demonstre o fluxo
    arquitetural, sem implementar um produto de negócio.
-   [ ] Axios estiver instalado, encapsulado por adaptador e configurado
    por variável de ambiente.
-   [ ] O frontend consumir a API por contratos e dependências injetadas,
    sem acoplamento direto dos módulos à instância Axios.
-   [ ] O backend registrar bindings necessários no Service Container e
    demonstrar inversão de dependência.
-   [ ] CORS, formato de respostas/erros e health check estiverem
    configurados e documentados.
-   [ ] Houver teste comprovando a substituição do cliente HTTP por mock
    e teste do endpoint técnico no backend.
-   [ ] Os arquivos `.env.example` estiverem presentes.
-   [ ] Os comandos de desenvolvimento, build, lint/typecheck e testes
    estiverem documentados e funcionais.
-   [ ] Os lockfiles estiverem versionados.
-   [ ] O README explicar como transformar o repositório em um novo
    projeto.
-   [ ] Não houver segredos, credenciais reais ou dados pessoais.
-   [ ] Não houver dependências, pastas ou abstrações criadas apenas por
    decoração.

## 11. Instrução final para a IA executora

Antes de começar a implementar:

1.  Inspecione as documentações oficiais das tecnologias e confirme as
    versões estáveis atuais.
2.  Apresente brevemente as decisões arquiteturais que pretende aplicar.
3.  Implemente o template completo na estrutura do repositório.
4.  Instale as dependências e valide a compatibilidade entre as versões.
5.  Execute os testes, lint, typecheck e builds disponíveis.
6.  Corrija os problemas encontrados.
7.  Ao finalizar, apresente a árvore de diretórios, as versões
    utilizadas, os comandos de execução e os resultados das validações.

**Prioridade:** criar uma base que possa ser clonada repetidamente para
projetos diferentes, com arquitetura clara e sustentável, sem carregar
regras de negócio de nenhum produto específico.
