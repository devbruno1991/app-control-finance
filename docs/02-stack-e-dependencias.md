# Stack e Dependências - Meu Controle

## 1. Visão Geral da Stack

O projeto utiliza uma stack moderna de frontend com foco em produtividade, padronização de UI e evolução gradual para uma arquitetura mais completa.

Na prática, hoje a aplicação combina:

- **Next.js + React + TypeScript** na base da aplicação;
- **Tailwind CSS + shadcn/ui + Radix** na camada de interface;
- **Recharts** para visualização gráfica no dashboard;
- utilitários para composição de classes e variantes de componentes;
- bibliotecas já instaladas para próximos passos (HTTP, validação e backend), ainda sem uso ativo em parte do código.

## 2. Stack Principal

### Next.js

- Framework principal do projeto.
- Estrutura de rotas com App Router em `src/app`.
- Responsável por layout global, roteamento e execução da aplicação (`next dev`, `next build`, `next start`).

### React

- Base de renderização da interface.
- Uso amplo de hooks (`useState`, `useEffect`, `useMemo`, `useCallback`) nas features.
- Atualização reativa da UI conforme estado local.

### TypeScript

- Tipagem dos componentes, dados e contratos internos.
- `tsconfig.json` com `strict: true`, ajudando qualidade e segurança de mudança.
- Alias `@/*` para organização de imports.

## 3. Estilização e UI

### Tailwind CSS

- Base de estilização utilitária do projeto.
- Presente nos componentes e telas via classes (`p-*`, `rounded-*`, `grid`, `text-*`, etc.).
- Configurado com `@tailwindcss/postcss`.

### shadcn/ui

- Estrutura de componentes UI instalada e configurada (`components.json`).
- Componentes presentes em `src/components/ui`.
- Já usado em partes relevantes (`Button`, `Input`, `Dialog`, `Calendar`).

### Radix UI

- Usado como base para componentes interativos da pasta `ui`.
- Evidência de uso em `button`, `dialog`, `tabs` e `dropdown-menu`.

### tw-animate-css

- Importado em `src/app/globals.css`.
- Disponibiliza utilitários de animação para a camada visual.

## 4. Componentização e Utilitários

### clsx

- Utilizado para composição condicional de classes.
- Uso centralizado em `src/lib/utils.ts`.

### tailwind-merge

- Utilizado para mesclar classes Tailwind sem conflito.
- Também centralizado em `src/lib/utils.ts`.

### class-variance-authority

- Utilizado para definir variantes de componentes (ex.: `Button`, `Tabs`).
- Ajuda a padronizar tamanhos/estados/variações de UI.

## 5. Gráficos e Visualização

### Recharts

- Está em uso ativo no módulo de dashboard.
- Presente em componentes de gráfico de área, barras e pizza/donut.
- Usado para exibir evolução de saldo, movimentação diária e distribuição de despesas.

## 6. Formulários e Validação

### React Hook Form

- **Instalado** no `package.json`.
- **Não há uso identificado no código atual de `src`**.

### Zod

- **Instalado** no `package.json`.
- **Não há uso identificado no código atual de `src`**.

Estado atual: validações de formulários estão sendo feitas manualmente em componentes (com estado local e mensagens de erro na UI).

## 7. Datas e Formatação

### date-fns

- Uso ativo nas features, principalmente dashboard e transações.
- Aplicado para:
  - parse/format de datas;
  - filtros por período;
  - manipulação de intervalo (início/fim de dia, semana e mês).
- Uso de locale pt-BR para formatação adaptada ao idioma do produto.

## 8. Requisições HTTP

### axios

- **Instalado** no `package.json`.
- **Não há uso identificado no código atual de `src`**.

Conclusão: a camada HTTP ainda não está integrada ao fluxo implementado das features.

## 9. Banco de Dados e ORM

### Prisma e @prisma/client

- Ambos estão instalados no projeto.
- **Não há uso identificado no código atual de `src`** (`PrismaClient` não aparece no fluxo analisado).
- Não há evidência de integração ativa com banco no frontend atual.

Conclusão: o ORM está preparado no projeto, mas ainda não conectado ao fluxo funcional atual.

## 10. Qualidade de Código

### ESLint

- Configurado no projeto com `eslint-config-next` (core web vitals + typescript).
- Script `npm run lint` disponível.
- Ajuda a manter padrão e reduzir problemas comuns de código.

### TypeScript

- Além da camada de tipagem, atua como ferramenta de qualidade.
- Ajuda a identificar erros cedo e melhora manutenção do código.

## 11. Estado Atual do Uso das Dependências

### Já em uso no projeto

- `next`, `react`, `react-dom`, `typescript`
- `tailwindcss`, `@tailwindcss/postcss`
- `shadcn`, `radix-ui`, `tw-animate-css`
- `clsx`, `tailwind-merge`, `class-variance-authority`
- `date-fns`, `react-day-picker`
- `recharts`
- `lucide-react`

### Instaladas, mas sem uso evidente no `src` atual

- `axios`
- `react-hook-form`
- `zod`
- `prisma`
- `@prisma/client`
- `react-icons`

### Candidatas naturais para evolução futura

- `axios` para integração HTTP com backend;
- `react-hook-form` + `zod` para formulários/validação mais robustos;
- `prisma` + `@prisma/client` para persistência de dados na camada backend.

## 12. Considerações Finais

A stack do Meu Controle é moderna e bem escolhida para um produto financeiro em evolução:

- já atende bem o estágio atual de MVP frontend;
- possui base sólida de UI e tipagem para crescer com segurança;
- está preparada para escalar para backend completo com persistência, validação e autenticação, sem necessidade de troca estrutural de tecnologias.
