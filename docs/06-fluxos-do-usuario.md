# Fluxos do Usuário - Meu Controle

## 1. Visão Geral dos Fluxos

No estado atual, o usuário interage com o sistema como uma aplicação frontend em Next.js com navegação por rotas e operações locais em memória.  
Os fluxos mais completos hoje estão em:

- Dashboard (visualização analítica por período);
- Transações (listagem, filtro, busca, criação, edição e exclusão local);
- Categorias (listagem, busca e CRUD local).

Os módulos de Cartões, Agenda e Minha Conta existem como rotas e telas iniciais, porém ainda sem fluxo funcional completo.

---

## 2. Fluxo Atual do Usuário

Fluxo implementado hoje, com base no código:

1. Usuário acessa o sistema sem login (não há autenticação obrigatória).
2. A rota raiz (`/`) redireciona para `/dashboard`.
3. O layout global carrega a navbar e o conteúdo da rota selecionada.
4. Usuário navega pelos módulos via menu principal (`/dashboard`, `/transactions`, `/categories`, `/cards`, `/agenda`).
5. A rota `/account` existe no projeto, mas não está disponível como link no menu principal da navbar.
6. Cada módulo responde com estado local e atualização imediata da interface.

Resumo importante do estado atual:

- não há sessão de usuário;
- não há backend conectado no fluxo principal;
- alterações de dados acontecem no cliente.

---

## 3. Fluxo do Dashboard

### Fluxo atual (implementado)

1. Usuário entra em `/dashboard`.
2. Visualiza cards de resumo e gráficos de saldo, despesas e movimentação diária.
3. Usa o filtro de período (`Semana`, `Mês`, `Hoje`) e/ou abre calendário para definir intervalo.
4. A tela recalcula dados visíveis e atualiza cards/gráficos em tempo real.

### Como o usuário interpreta os dados

- cards mostram resultado do período, entradas e saídas;
- gráficos dão visão de tendência (saldo), composição (despesas) e comportamento diário (entradas x saídas);
- as cores ajudam leitura rápida (positivo/negativo e categorias).

### Limite atual

Os dados exibidos são de arquivos locais/mocks e cálculos client-side.

---

## 4. Fluxo de Transações

### Fluxo atual (implementado)

1. Usuário acessa `/transactions`.
2. Visualiza tabela de transações com colunas de descrição, valor, categoria, tipo, status, data e ações.
3. Aplica filtro por status.
4. Usa busca por descrição/categoria.
5. Ajusta período pelo mesmo seletor de datas usado no dashboard.
6. Navega entre páginas da tabela.

### Criação de nova transação

1. Clica em `Nova Transação`.
2. Modal abre com formulário.
3. Preenche campos obrigatórios (descrição, valor, categoria, tipo, status, data).
4. Ao salvar, item é adicionado no estado local e aparece na lista.

### Edição

1. Clica em `Editar` na linha desejada.
2. Modal abre preenchido com os dados atuais.
3. Salva alterações.
4. Interface atualiza a linha correspondente em memória.

### Exclusão

1. Clica em `Excluir`.
2. Sistema pede confirmação.
3. Confirmando, item é removido da lista local e a UI atualiza.

### Limite atual

Não há persistência externa: recarregar a página restaura dados iniciais.

---

## 5. Fluxo de Categorias

### Fluxo atual (implementado)

1. Usuário acessa `/categories`.
2. Visualiza lista de categorias.
3. Usa busca por nome para filtrar resultados.

### Criação

1. Clica em `Criar Nova Categoria`.
2. Modal abre com nome e seleção de cor.
3. Salva e nova categoria entra na lista em memória.

### Edição

1. Clica no ícone de editar da categoria.
2. Modal abre com dados preenchidos.
3. Salva e item é atualizado na lista local.

### Exclusão

1. Clica no ícone de excluir.
2. Categoria é removida da lista local.

### Limite atual

Mudanças não persistem após reload da página.

---

## 6. Fluxo de Navegação

### Uso da navbar

- presente globalmente no layout;
- links para `dashboard`, `transactions`, `categories`, `cards` e `agenda`;
- destaque visual da rota ativa.

### Mudança de páginas

A navegação entre páginas ocorre por links do menu, com troca de rota no App Router.

### Desktop vs Mobile

- **Desktop**: menu horizontal com links para `dashboard`, `transactions`, `categories`, `cards` e `agenda`.
- **Desktop (lado direito)**: “Minha Conta | Sair” aparecem como texto visual.
- **Mobile**: botão de menu (`☰`) abre lista vertical de links do menu principal.

Observação: existe rota `/account`, mas ela não está como link no menu principal atual.  
Observação adicional: “Minha Conta” e “Sair” na navbar não possuem fluxo funcional implementado (não há login/logout ativo no código atual).

---

## 7. Fluxos Incompletos ou Não Implementados

### Cartões (`/cards`)

- estado atual: tela inicial com título;
- não há fluxo de cadastro, fatura, limite ou gerenciamento.

### Agenda (`/agenda`)

- estado atual: tela inicial com título;
- não há fluxo de eventos, lembretes ou calendário operacional da agenda.

### Minha Conta (`/account`)

- estado atual: tela inicial com título;
- não há fluxo de perfil, segurança de conta ou configuração de usuário.

---

## 8. Limitações dos Fluxos Atuais

Limitações reais observadas:

- ausência de login/autenticação funcional;
- ausência de persistência real das operações;
- ausência de sincronização com backend;
- experiência limitada ao contexto da sessão atual;
- parte dos módulos ainda sem funcionalidades de negócio completas.

Impacto prático:

- perda de dados ao recarregar;
- impossibilidade de continuidade de uso entre sessões/dispositivos;
- uso restrito a cenário de MVP frontend.

---

## 9. Fluxo Futuro Esperado

### Fluxo futuro (visão de produto, não implementado no código atual)

1. Usuário autentica (login) e entra em contexto pessoal.
2. Sistema direciona para dashboard com dados reais da conta.
3. Operações de transações/categorias persistem em backend.
4. Dados permanecem consistentes entre sessões e dispositivos.
5. Usuário autenticado gerencia seu histórico financeiro com segurança.

Melhorias de UX esperadas:

- estados de carregamento/erro mais robustos para chamadas remotas;
- feedback mais claro de sucesso/falha em operações;
- continuidade de jornada com dados históricos reais.

---

## 10. Jornada Completa do Usuário

### Jornada atual (implementada)

Usuário -> entra sem login -> é redirecionado ao dashboard -> navega pela navbar -> gerencia transações/categorias localmente -> acompanha dados simulados no dashboard.

### Jornada ideal (futura, não implementada)

Usuário -> autentica -> entra no dashboard com dados persistidos -> registra e acompanha transações reais -> organiza categorias -> acompanha evolução financeira contínua com histórico confiável.

---

## 11. Conclusão

O sistema já possui fluxos bem definidos para um MVP frontend: navegação global, dashboard funcional e operações locais em transações/categorias.  
A rota `/account` já existe, porém ainda não está integrada ao menu principal nem a um fluxo real de autenticação.  
Para suportar uso real em produção, os próximos passos são claros: autenticação, persistência de dados e integração backend para tornar a jornada contínua, segura e consistente.