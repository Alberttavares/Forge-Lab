# Política de Segurança

## Como reportar vulnerabilidades

**Não reporte vulnerabilidades de segurança por meio de Issues públicas, Discussions ou Pull Requests no GitHub.** A divulgação pública antes da disponibilização de uma correção pode expor os mantenedores e projetos derivados deste template.

### Canal privado de contato

> **Aviso ao mantenedor:** ainda não há um endereço de e-mail dedicado de segurança ou canal externo privado configurado neste repositório. Antes de receber relatos externos, o mantenedor deve habilitar o **GitHub Private Vulnerability Reporting** (em **Settings -> Security -> Code security -> Private vulnerability reporting**) e/ou cadastrar um endereço de contato privado neste arquivo.

Enquanto um e-mail dedicado não for configurado pelo mantenedor, utilize o **GitHub Private Vulnerability Reporting** na aba **Security** do repositório (quando habilitado) ou entre em contato de forma privada com o mantenedor antes de abrir qualquer registro público.

## O que incluir no relatório

Para agilizar a análise e a reprodução do problema, inclua o máximo possível das seguintes informações:

- **Área afetada**: se o problema ocorre em `backend/` (API Laravel), `frontend/` (Next.js App Router), workflows de CI (`.github/workflows/`) ou configuração/documentação.
- **Localização**: caminhos de arquivos, rotas afetadas (ex.: `/api/v1/...`) ou chaves de configuração envolvidas.
- **Versão / Commit**: hash do commit ou versões das dependências (`composer.lock` / `yarn.lock`) utilizadas no teste.
- **Passos para reprodução**: sequência clara e mínima de passos ou requisição/payload de prova de conceito.
- **Impacto potencial**: o que pode ser explorado (ex.: bypass de CORS, exposição de dados sensíveis, escalonamento de privilégios, injeção em SSR).
- **Detalhes do ambiente**: versões de PHP, Node.js e sistema operacional, quando relevantes. **Não** inclua credenciais reais, chaves de API ou dados de produção.

## Processo de análise e tratamento

Após o recebimento do relato por canal privado:

1. **Confirmação e triagem**: o mantenedor avalia o relato para confirmar se o comportamento é reproduzível e pertence ao escopo deste repositório-template.
2. **Avaliação de impacto**: são analisados a criticidade e os componentes afetados (`backend/`, `frontend/` ou dependências).
3. **Correção e validação**: a correção é desenvolvida de forma privada e validada com as suítes de testes e análise estática do projeto (`composer test`, `composer analyse`, `yarn test`, `yarn typecheck`, `yarn lint`, `yarn build`).
4. **Atualização e divulgação**: após o merge da correção na branch `main`, os lockfiles ou configurações impactadas são atualizados e a correção pode ser documentada com segurança.

## Política de atualizações e escopo de segurança

- Correções de segurança e atualizações de dependências são aplicadas na branch `main`.
- Por se tratar de um **repositório-template** (e não de um serviço hospedado):
  - Projetos criados ou clonados a partir deste template não recebem atualizações automáticas e precisam incorporar correções de segurança e dependências de forma independente.
  - Cada projeto derivado é responsável por revisar e configurar seus controles de segurança antes de ir para produção, incluindo:
    - Gerar uma `APP_KEY` exclusiva e definir `APP_ENV=production` e `APP_DEBUG=false` em `backend/.env`.
    - Restringir `CORS_ALLOWED_ORIGINS` exclusivamente às origens confiáveis do frontend.
    - Nunca armazenar segredos, tokens privados ou credenciais internas nas variáveis `NEXT_PUBLIC_*` em `frontend/`.
    - Implementar autenticação, autorização, segurança de banco de dados e rate limiting conforme as necessidades do produto.
