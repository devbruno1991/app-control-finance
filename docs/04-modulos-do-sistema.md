# Módulos do Sistema - Meu Controle

## 1. Visão Geral dos Módulos

O sistema está organizado em módulos funcionais dentro de `src/features`, com rotas finas em `src/app` que apenas encaminham para as respectivas screens.  
No estado atual, trata-se de um produto **frontend com foco em experiência e estrutura modular**, ainda sem integração backend evidente no código analisado.

Essa organização permite evolução independente de cada módulo, facilitando manutenção, escalabilidade e futura integração com backend.

Módulos identificados no projeto:

- Dashboard
- Transações
- Categorias
- Cartões
- Agenda
- Minha Conta
- Navegação global (Navbar, em `src/components/navbar`)

## 2. Dashboard

### Objetivo do módulo

Oferecer visão consolidada da situação financeira por período, com indicadores e gráficos de apoio à decisão.

### O que ele apresenta hoje

- resumo do período (resultado, entradas e saídas);
- gráfico de evolução do saldo;
- gráfico de despesas por categoria (donut);
- gráfico de movimentação diária (entradas x saídas);
- seletor de período (semana, mês, hoje, e intervalo no calendário).

### Como funciona atualmente

- a rota `/dashboard` renderiza `DashboardScreen`;
- `DashboardScreen` usa `useState` para período e `useMemo` para filtrar/processar dados;
- os componentes de visualização usam Recharts;
- filtros de período alteram os dados apresentados em tempo real na UI.

### De onde vêm os dados

Dados locais em `dashboard-data.ts` (arrays mock de saldo, movimentação e despesas por categoria).

### O que já está implementado

- filtro por intervalo de datas;
- cards de resumo;
- gráficos funcionais com atualização por período;
- calendário customizado integrado ao seletor.

### O que ainda não está completo

- não há fonte de dados externa;
- não há persistência real;
- parte dos valores de “projeção” é calculada localmente por multiplicadores (simulação de UI).

### Melhorias futuras recomendadas

- conectar com API real para obter dados por período;
- substituir projeções simuladas por regras de negócio parametrizadas;
- incluir comparativos históricos (mês anterior, metas e desvio).

## 3. Transações

### Objetivo do módulo

Permitir controle operacional de lançamentos financeiros (entradas e saídas).

### Funcionalidades atuais

- tabela de transações;
- filtro por status (`Todas`, `Pago`, `Recebido`, `A pagar`, `A receber`);
- busca por descrição e categoria;
- filtro por período (integrado ao mesmo `PeriodHeader`);
- paginação local;
- modal para criação e edição;
- exclusão com confirmação.

### Criação, edição e exclusão

- criação: gera `id` com `crypto.randomUUID()` e adiciona item no estado local;
- edição: atualiza item existente por `id`;
- exclusão: remove item do array após `window.confirm`.

### Como os dados são manipulados hoje

- estado principal em `useState` (`items`);
- dados iniciais vindos de `transactions-data.ts`;
- categorias resolvidas via mock compartilhado (`shared/mock-data/categories.ts`);
- filtros e paginação calculados com `useMemo`.

### Limitações atuais

- sem persistência após recarregar a página;
- sem integração com backend/API;
- validações de formulário feitas manualmente no componente (sem RHF/Zod no fluxo atual).

### Melhorias futuras

- persistência em backend com endpoints de transação;
- validação formal com React Hook Form + Zod;
- auditoria de alterações e reconciliação por conta/cartão.

## 4. Categorias

### Objetivo

Gerenciar categorias financeiras usadas na classificação de transações.

### Funcionalidades atuais (CRUD)

- listagem de categorias;
- criação de nova categoria;
- edição de categoria existente;
- exclusão de categoria;
- seleção de cor por paleta.

### Como funciona a busca

- busca textual por nome;
- filtro em memória com normalização para minúsculas.

### Como os dados são armazenados atualmente

- dados iniciais vindos de `categoriesMock`;
- estado local em `useState` dentro de `CategoriesScreen`;
- alterações ficam apenas na sessão atual.

### Limitações

- ausência de persistência real;
- sem controle de conflito/duplicidade no backend;
- sem vínculo persistente entre categorias customizadas e transações em banco.

### Melhorias futuras

- salvar categorias em banco de dados;
- adicionar regras de integridade (nome único, soft delete, categoria padrão);
- permitir ordenação e agrupamento customizado pelo usuário.

## 5. Cartões

### Objetivo do módulo

Pelo contexto do produto, deve concentrar gestão de cartões de crédito e seus ciclos/faturas.

### Estado atual

Módulo em estágio inicial (placeholder).

### O que está implementado

- rota `/cards`;
- screen `CardsScreen` com título estático “Cartões”.

### O que falta

- cadastro/edição de cartões;
- faturas, limites, fechamento/vencimento;
- relacionamento com transações.

### Como deveria evoluir

- incluir entidade de cartão e ciclo de fatura;
- consolidar transações por cartão e competência;
- suportar indicadores de limite utilizado, valor atual e projeção de fechamento.

## 6. Agenda

### Objetivo do módulo

No contexto financeiro, tende a apoiar organização de eventos financeiros (vencimentos, lembretes e compromissos).

### Estado atual

Módulo inicial (placeholder).

### Funcionalidades existentes

- rota `/agenda`;
- screen `AgendaScreen` com título estático “Agenda”.

### O que ainda não existe

- cadastro de eventos;
- lembretes/notificações;
- calendário funcional de compromissos.

### Evolução futura recomendada

- implementar agenda de vencimentos recorrentes;
- associar eventos a categorias e transações previstas;
- incluir alertas (in-app e futuramente push/e-mail, se fizer sentido no produto).

## 7. Minha Conta

### Objetivo do módulo

Centralizar configurações e dados do usuário.

### Estado atual

Módulo inicial (placeholder).

### Funcionalidades existentes

- rota `/account`;
- screen `AccountScreen` com título estático “Minha Conta”.

### O que falta implementar

- perfil do usuário;
- preferências (moeda, idioma, notificações);
- segurança de conta (senha, sessões, autenticação real).

### Melhorias futuras

- integrar autenticação/autorização;
- permitir gestão de dados pessoais e preferências financeiras;
- registrar trilha de auditoria de ações sensíveis.

## 8. Navegação (Navbar)

### Papel da navbar no sistema

A navbar é o elemento de navegação global no layout raiz e organiza o acesso entre os módulos principais.

### Como ela organiza as rotas

Links atuais:

- `/dashboard` (Visão Geral)
- `/transactions` (Transações)
- `/categories` (Categorias)
- `/cards` (Cartões de crédito)
- `/agenda` (Agenda)

Observação: a rota `/account` existe, mas não está no menu principal atual; “Minha Conta” aparece como texto no lado direito da barra.

### Comportamento desktop e mobile

- desktop: menu horizontal com destaque visual da rota ativa;
- mobile: botão de menu (`☰`) abre lista vertical de links.

### Como identifica rota ativa

Usa `usePathname` do Next.js e compara com o `path` de cada item do menu.

### Importância para UX

- reduz fricção de navegação;
- mantém consistência entre telas;
- facilita percepção de contexto (qual módulo está ativo).

## 9. Estado Atual do Produto

O sistema está em um estágio de **MVP frontend estruturado**, com foco em experiência, layout e fluxos de interação locais.

O que já está funcional:

- navegação principal;
- dashboard com filtros e gráficos;
- transações com CRUD local, filtros, busca e paginação;
- categorias com CRUD local e busca.

O que ainda é simulado:

- dados financeiros vindos de mocks locais;
- parte de projeções exibidas em dashboard calculadas localmente.

O que ainda não existe (com evidência no código atual):

- integração backend ativa para os módulos;
- persistência durável de dados;
- autenticação funcional de usuário;
- módulos de cartões, agenda e conta com regras completas.

## 10. Próximos Passos por Módulo

- **Dashboard** -> integrar dados reais por período e consolidar indicadores com regras de negócio.
- **Transações** -> implementar persistência backend (create/update/delete/list) e validação robusta.
- **Categorias** -> persistir categorias em banco, com regras de integridade e vínculo com transações.
- **Cartões** -> construir domínio de cartões/faturas/limites e integração com transações.
- **Agenda** -> implementar eventos financeiros recorrentes, lembretes e calendário operacional.
- **Minha Conta** -> implementar autenticação, perfil e configurações de usuário.
- **Navegação** -> alinhar acesso à rota `/account` no menu e evoluir estados de navegação conforme novos fluxos.

---

### Conclusão

O Meu Controle apresenta uma estrutura modular bem definida, com separação clara entre domínios e uma base arquitetural sólida para evolução incremental.

Atualmente, o sistema funciona como um MVP frontend estruturado, com foco em experiência do usuário e organização dos fluxos financeiros.

No estado atual do código, embora ainda dependa de evolução em backend, persistência e segurança, a arquitetura existente já está preparada para suportar essas camadas sem necessidade de refatoração significativa.

Isso posiciona o projeto como uma base consistente e escalável para evolução para um SaaS financeiro completo.