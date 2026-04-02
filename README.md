# 💸 Meu Controle
![Next.js](https://img.shields.io/badge/Next.js-000?logo=next.js)
![React](https://img.shields.io/badge/React-20232A?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript)
![Status](https://img.shields.io/badge/status-MVP-blue)

Aplicação web de controle financeiro pessoal com arquitetura modular, UI consistente e evolução incremental para um produto SaaS financeiro.

---

## Sumário

- [Visão Geral](#visão-geral)
- [Status Atual do Produto](#status-atual-do-produto)
- [Funcionalidades](#funcionalidades)
- [Arquitetura Resumida](#arquitetura-resumida)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Stack Tecnológica](#stack-tecnológica)
- [Instalação e Execução](#instalação-e-execução)
- [Scripts](#scripts)
- [Limitações Atuais](#limitações-atuais)
- [Evolução Recomendada](#evolução-recomendada)
- [Documentação Técnica](#documentação-técnica)
- [Conclusão](#conclusão)

---

## Visão Geral

O **Meu Controle** é um projeto de gestão financeira pessoal orientado a frontend.
O foco atual é entregar uma experiência clara para leitura de indicadores e operação financeira básica, com base arquitetural preparada para crescer.

Objetivos centrais:

- consolidar visão de resultado financeiro por período;
- facilitar a gestão de transações;
- estruturar classificação por categorias;
- manter organização técnica para evolução sem ruptura.

---

## Status Atual do Produto

O projeto está em estágio de **MVP frontend estruturado**.

Estado real do código hoje:

- módulos `Dashboard`, `Transações` e `Categorias` funcionais no frontend;
- dados locais/mock para fluxos principais;
- estado em memória com React hooks;
- sem persistência durável;
- sem backend funcional integrado ao fluxo principal;
- sem autenticação/sessão implementada.

> Observação importante: dependências como `axios`, `prisma`, `@prisma/client`, `react-hook-form` e `zod` estão instaladas, porém não conectadas ao fluxo principal atual.

---

## Funcionalidades

### Dashboard (`/dashboard`) — funcional no frontend

- cards de resumo (resultado, entradas e saídas);
- gráfico de evolução de saldo;
- gráfico de despesas por categoria (donut);
- gráfico de movimentação diária;
- filtro por período (`Semana`, `Mês`, `Hoje`) com seleção por calendário.

### Transações (`/transactions`) — funcional no frontend

- listagem em tabela;
- filtros por status;
- busca por descrição/categoria;
- paginação local;
- criação, edição e exclusão via modal.

### Categorias (`/categories`) — funcional no frontend

- listagem e busca;
- criação, edição e exclusão;
- seleção de cor por categoria.

### Módulos em estado inicial (placeholder)

- `Cartões` (`/cards`);
- `Agenda` (`/agenda`);
- `Minha Conta` (`/account`).

Observações de navegação:

- a rota `/account` existe, mas não está no menu principal;
- “Minha Conta” e “Sair” na navbar são elementos visuais no estado atual.

---

## Arquitetura Resumida

A aplicação segue abordagem **feature-based** (por domínio), com separação clara de responsabilidades:

- **Rota** (`src/app`): entrada por URL;
- **Screen** (`src/features/*-screen.tsx`): composição da página;
- **Componentes da feature** (`src/features/*/components`): UI específica;
- **Componentes compartilhados** (`src/components/ui`, `src/components/navbar`): base reutilizável.

Fluxo técnico atual:

```text
Rota -> Screen -> Estado local/mocks -> Componentes -> Renderização React
```

Pontos arquiteturais relevantes:

- App Router com `layout.tsx` global;
- redirecionamento de `/` para `/dashboard`;
- tipagem forte com TypeScript (`strict: true`).

---

## Estrutura de Pastas

```text
controle-app/
├─ docs/
├─ src/
│  ├─ app/
│  ├─ features/
│  ├─ components/
│  ├─ shared/
│  └─ lib/
├─ package.json
├─ tsconfig.json
├─ components.json
└─ README.md
```

Resumo por camada:

- `src/app`: rotas e layout global;
- `src/features`: domínios funcionais;
- `src/components`: componentes compartilhados (`navbar` + `ui`);
- `src/shared`: dados compartilhados (mocks);
- `src/lib`: utilitários transversais.

---

## Stack Tecnológica

### Em uso no código atual

- Next.js 16 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS 4
- shadcn/ui + Radix UI
- Recharts
- date-fns + react-day-picker
- clsx + tailwind-merge + class-variance-authority
- lucide-react

### Configuração de base relevante

- `tsconfig.json` com `strict: true`;
- alias de import `@/*` para `./src/*`;
- ESLint com `eslint-config-next` (core web vitals + typescript);
- `components.json` configurado para shadcn (`radix-nova`, aliases de `ui`, `components`, `utils`).

---

## Instalação e Execução

### Pré-requisitos

- Node.js LTS recomendado;
- npm.

### 1) Instalar dependências

```bash
npm install
```

### Instalação manual das bibliotecas (opcional)

Para ambientes sem lockfile ou para setup incremental, seguem os pacotes usados no projeto.

Core (framework e runtime):

```bash
npm install next react react-dom
```

UI e estilo:

```bash
npm install radix-ui shadcn tailwind-merge tw-animate-css class-variance-authority clsx lucide-react react-icons react-day-picker
```

Dados, gráficos e utilitários:

```bash
npm install recharts date-fns axios
```

Validação e formulários:

```bash
npm install react-hook-form zod
```

ORM e acesso a dados (preparação para backend):

```bash
npm install prisma @prisma/client
```

Dependências de desenvolvimento:

```bash
npm install -D @tailwindcss/postcss @types/node @types/react @types/react-dom eslint eslint-config-next tailwindcss typescript
```

> Recomendação: para manter versões exatamente iguais ao projeto, prefira `npm install` com o lockfile versionado.

### 2) Rodar em desenvolvimento

```bash
npm run dev
```

Aplicação disponível em:

- `http://localhost:3000`

A rota raiz redireciona para `/dashboard`.

### 3) Build de produção

```bash
npm run build
npm run start
```

---

## Scripts

- `npm run dev` - ambiente de desenvolvimento;
- `npm run build` - build de produção;
- `npm run start` - execução da build;
- `npm run lint` - análise estática com ESLint.

---

## Limitações Atuais

- ausência de backend funcional no fluxo principal;
- ausência de persistência real para transações e categorias;
- ausência de autenticação e sessão;
- perda de alterações ao recarregar a página;
- módulos `cards`, `agenda` e `account` ainda incompletos.

Impacto:

- base excelente para validação de produto/UX e evolução de frontend;
- ainda não adequada para produção com dados financeiros críticos.

---

## Evolução Recomendada

Próximos passos técnicos naturais:

1. implementar autenticação e sessão;
2. criar backend de domínio (dashboard, transações, categorias, conta);
3. integrar persistência em banco de dados;
4. formalizar validações ponta a ponta (`react-hook-form` + `zod`);
5. evoluir módulos `cards`, `agenda` e `account`;
6. incluir observabilidade e tratamento robusto de erro.

---

## Documentação Técnica

A pasta `docs/` concentra o detalhamento técnico:

- `docs/01-visao-geral-do-produto.md`
- `docs/02-stack-e-dependencias.md`
- `docs/03-arquitetura-atual-do-projeto.md`
- `docs/04-modulos-do-sistema.md`
- `docs/05-design-system-e-padroes-de-ui.md`
- `docs/06-fluxos-do-usuario.md`
- `docs/07-dados-mocks-e-limitacoes-atuais.md`

Recomendação: manter `README.md` e `docs/` sincronizados a cada evolução relevante.

---

## Conclusão

O **Meu Controle** já possui base técnica sólida para crescimento: arquitetura modular, módulos centrais funcionais no frontend, documentação robusta e stack moderna.

No estado atual, ainda depende de backend, persistência e autenticação para operação real em produção.
Com a evolução dessas camadas, o projeto está bem posicionado para consolidar-se como um SaaS financeiro.
