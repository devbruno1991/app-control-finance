# Arquitetura Atual do Projeto - Meu Controle

## 1. Visão Geral da Arquitetura

O projeto segue uma abordagem **frontend-first**, onde a camada de interface e experiência do usuário está priorizada antes da integração completa com backend e persistência.

Atualmente, o sistema está estruturado como uma aplicação **frontend em Next.js (v16) com App Router**, usando React e TypeScript.  
Hoje, a maior parte da lógica de negócio visível está no cliente (`"use client"`), com composição por domínio em `src/features`.

Fluxo geral atual:

1. o usuário acessa uma rota em `src/app`;
2. a rota (arquivo `page.tsx`) atua como wrapper fino e renderiza uma screen de `src/features`;
3. a screen orquestra estado local, filtros, componentes e dados;
4. os dados vêm de mocks/arrays locais (sem consumo de API no código analisado);
5. a UI é atualizada por `useState`, `useMemo`, `useEffect` e re-renderização do React.

Também há uma separação consistente entre:

- **camada de rota** (App Router);
- **camada de feature** (screen + componentes por domínio);
- **camada de UI compartilhada** (`src/components/ui`, com base em shadcn/Radix).

## 2. Estrutura de Pastas

Estrutura real analisada:

### `src/app`

Responsável pelas rotas do App Router e layout global.

- `layout.tsx`: layout raiz da aplicação (fonts, `Navbar`, `<main>` global).
- `page.tsx`: redireciona `/` para `/dashboard`.
- subpastas de rota com `page.tsx`: `dashboard`, `transactions`, `categories`, `cards`, `agenda`, `account`.

### `src/features`

Camada de domínio (feature-first). Cada domínio possui:

- `*-screen.tsx` (composição da tela);
- `components/` (UI específica da feature);
- arquivos de dados/tipos locais (ex.: `dashboard-data.ts`, `transactions-data.ts`, `categories-data.ts`).

Domínios existentes:

- `dashboard`
- `transactions`
- `categories`
- `cards`
- `agenda`
- `account`

### `src/components`

Componentes compartilhados entre features:

- `navbar/navbar.tsx`: navegação global;
- `ui/*`: componentes base (Button, Input, Dialog, Calendar etc.), no padrão shadcn + Radix.

Observação: as pastas `src/components/cards` e `src/components/charts` existem, mas estão vazias no estado atual.

### `src/shared`

Conteúdo compartilhado não ligado a uma feature específica.

- `mock-data/categories.ts`: mock central de categorias usado por múltiplas telas.

### `src/lib`

Utilitários transversais.

- `utils.ts`: função `cn()` para composição de classes (`clsx` + `tailwind-merge`).

## 3. Camada de Rotas (Next.js App Router)

O App Router está organizado por segmento de pasta em `src/app`, com um `page.tsx` por rota.

Rotas mapeadas:

- `/dashboard` -> `DashboardScreen`
- `/transactions` -> `TransactionsScreen`
- `/categories` -> `CategoriesScreen`
- `/cards` -> `CardsScreen`
- `/agenda` -> `AgendaScreen`
- `/account` -> `AccountScreen`

Como o `layout.tsx` funciona hoje:

- define metadados (`title` e `description`);
- injeta fontes `Geist`/`Geist_Mono`;
- aplica estilos globais;
- renderiza `Navbar` para todas as rotas;
- envolve o conteúdo da página em `<main>` centralizado.

Redirect da página inicial:

- em `src/app/page.tsx`, há `redirect("/dashboard")`.
- isso torna `/dashboard` a entrada efetiva da aplicação atualmente.

## 4. Camada de Features (Arquitetura por domínio)

A arquitetura segue um padrão próximo de **Feature-Based Architecture (ou Modular Architecture)**, no qual cada domínio encapsula sua própria UI, dados e lógica.

Dentro dessa abordagem, as features estão organizadas por domínio funcional, com separação clara entre rota e tela:

- a rota importa e renderiza a screen;
- a screen concentra composição, estado e interações da página;
- componentes menores ficam na pasta `components` da própria feature.

Como cada tela funciona hoje:

- **Dashboard**: filtra dados mock por período e renderiza cards/gráficos com Recharts.
- **Transactions**: tabela com filtro por status, busca textual, recorte por período, paginação e modal de criação/edição/exclusão em memória.
- **Categories**: CRUD local de categorias (criar, editar, excluir, buscar), sem persistência externa.
- **Cards / Agenda / Account**: telas simples de placeholder (título), sem fluxo de negócio completo ainda.

Vantagens dessa abordagem:

- modularidade por domínio;
- menor acoplamento entre páginas;
- evolução incremental de cada feature;
- boa base para introduzir serviços/API por feature no futuro.

## 5. Componentes Compartilhados

### Pasta `components`

Centraliza elementos reutilizáveis entre features.

### `navbar`

`src/components/navbar/navbar.tsx` implementa navegação global:

- menu desktop com destaque de rota ativa via `usePathname`;
- menu mobile com estado local (`open`);
- links para as rotas principais.

### `components/ui` (shadcn)

A base visual utiliza componentes no padrão shadcn/Radix (com `components.json` configurado).  
No uso atual das features, aparecem principalmente:

- `Button`
- `Input`
- `Dialog`
- `Calendar`

### Reutilização

Há reaproveitamento consistente de componentes de UI entre dashboard, transactions e categories, reduzindo duplicação e mantendo padrão visual comum.

## 6. Fluxo Técnico Atual do Sistema

Fluxo técnico passo a passo hoje:

1. **Usuário acessa uma rota** (`/dashboard`, `/transactions`, `/categories` etc.).
2. **Rota App Router** (`src/app/<rota>/page.tsx`) renderiza uma screen da feature correspondente.
3. **Screen monta a UI**, conectando componentes internos, filtros, tabelas, cards e modais.
4. **Dados são carregados localmente** (mocks e arrays em arquivos `.ts`), sem chamada de API identificada no código de `src`.
5. **UI é atualizada por estado local React** (`setState`, `useMemo`, `useEffect`), com re-render imediato no cliente.

## 7. Gerenciamento de Dados Atual

### Uso de `useState`

Presente nas telas principais para manter estado de UI e dados em memória:

- período e filtros no dashboard/transactions;
- coleção de transações e categorias durante a sessão;
- controle de modal, paginação e busca.

### Uso de mocks

Dados iniciais vêm de arquivos locais:

- `dashboard-data.ts`
- `transactions-data.ts`
- `shared/mock-data/categories.ts`

### Persistência real

Não há persistência real evidente no frontend analisado (ex.: banco sincronizado via API).  
As alterações feitas em tela existem apenas no estado da sessão atual.

### Uso de API

Não foi identificado consumo de API (`axios`/fetch de backend) no código de `src` analisado.

## 8. Dependências e Stack (resumo técnico)

Com base no `package.json`:

- **Next.js**: framework principal (App Router).
- **React / React DOM**: base de UI.
- **Tailwind CSS**: estilização utilitária global.
- **shadcn/ui + Radix**: base de componentes de interface reutilizáveis.
- **Recharts**: gráficos do dashboard.
- **React Hook Form**: está instalado, mas não há uso evidente no código atual de `src`.
- **Zod**: está instalado, mas não há validação com Zod evidente no código atual de `src`.
- **Axios**: está instalado, porém sem uso identificado no código analisado.
- **Prisma / @prisma/client**: dependências instaladas no projeto, mas não há uso evidente no `src` (não há evidência de banco ativo integrado ao frontend atual).

## 9. Pontos Fortes da Arquitetura Atual

- Separação clara entre rota (`src/app`) e tela de domínio (`src/features`).
- Organização por feature facilita manutenção e evolução incremental.
- Componentização consistente com base compartilhada em `components/ui`.
- Layout global e navegação centralizados, evitando repetição.
- Uso de TypeScript em tipos de domínio (transações/categorias), melhorando segurança de mudanças.
- Estrutura pronta para acoplar camadas futuras (`services`, `hooks`, integração de API por feature).

## 10. Limitações da Arquitetura Atual

- Dados majoritariamente em mock/local state (sem persistência durável).
- Ausência de integração backend visível no fluxo atual.
- Dependências de backend (Axios/Prisma) instaladas, mas sem uso efetivo no código analisado.
- Não há evidência de autenticação/autorização implementada no frontend atual.
- Funcionalidades de `cards`, `agenda` e `account` ainda estão em estágio inicial (telas placeholder).
- Parte da validação de formulários é manual, sem uso de React Hook Form + Zod neste estado atual.

## 11. Preparação para Escalabilidade

Elementos já existentes que ajudam crescimento futuro:

- **Arquitetura por domínio**: facilita escalar por feature sem concentrar tudo em uma camada única.
- **Rota fina + screen**: simplifica refatorações e testes por responsabilidade.
- **UI compartilhada**: acelera construção de novas telas mantendo consistência.
- **Tipagem de modelos locais**: reduz regressões ao ampliar regras de negócio.
- **Dependências já preparadas** (`axios`, `prisma`, `react-hook-form`, `zod`): base técnica disponível para próxima etapa de integração, mesmo que ainda não utilizada de forma efetiva no código atual.

Essa base permite evoluir para uma arquitetura mais robusta, como:

- introdução de camada de services por feature
- integração com API REST ou Server Actions
- uso de banco via Prisma
- controle de autenticação e autorização
---

### Conclusão

No estado atual, o **Meu Controle** é uma aplicação frontend moderna e bem estruturada para evolução, com organização sólida em App Router + features por domínio.  
Ao mesmo tempo, a arquitetura ainda está em fase de consolidação funcional: os fluxos principais operam com dados locais/mocks e sem integração backend real evidente no código analisado.

# trocar o texto de conclusão caso necessario para ser mais profissional
### Conclusão
O projeto Meu Controle apresenta uma base arquitetural sólida para um produto financeiro moderno, com boa separação de responsabilidades e organização por domínio.

Apesar de ainda operar majoritariamente com dados locais e mocks, a estrutura atual já está preparada para evolução incremental, permitindo a introdução de backend, persistência, autenticação e integrações externas sem necessidade de reestruturação profunda.

Isso posiciona o projeto como um MVP bem estruturado, com alto potencial de escalabilidade.
