# Visão Geral do Produto - Meu Controle

## 1. O que é o Meu Controle

O **Meu Controle** é uma aplicação web de controle financeiro pessoal construída com foco em clareza de informações, organização de dados e evolução incremental de produto.

No estado atual do código, o sistema está estruturado como um **MVP frontend**, desenvolvido com Next.js (App Router), React e TypeScript, com navegação funcional entre módulos e experiência de uso consistente no cliente.

Seu propósito central é oferecer uma base prática para gestão financeira cotidiana, permitindo ao usuário:

- visualizar indicadores consolidados por período;
- organizar transações em um fluxo operacional único;
- manter categorias para classificação de receitas e despesas;
- ter uma interface clara para acompanhamento financeiro recorrente.

Em termos de maturidade de produto, o projeto já apresenta fundamentos arquiteturais sólidos (organização por features, separação de responsabilidades, componentização e documentação técnica), mas ainda depende das camadas de persistência, backend e autenticação para uma operação completa em produção.

---

## 2. Problema que o produto resolve

O produto endereça dores reais de controle financeiro pessoal que costumam surgir quando o acompanhamento depende de registros manuais, planilhas desconectadas ou memória operacional.

### Falta de visão consolidada das finanças

Sem consolidação por período, o usuário perde visibilidade sobre resultado financeiro, equilíbrio entre entradas e saídas e distribuição de despesas.

No estado atual, o dashboard resolve parte relevante dessa dor ao centralizar:

- resultado do período;
- valores de entradas e saídas;
- evolução do saldo;
- distribuição de despesas por categoria;
- movimentação diária.

### Dificuldade de organizar transações

Quando transações não estão classificadas e filtráveis, o controle diário vira retrabalho.

O módulo de transações já entrega fluxo prático para:

- listar lançamentos;
- filtrar por status;
- pesquisar por descrição/categoria;
- recortar por período;
- criar, editar e excluir itens no frontend.

### Dificuldade de identificar padrões de gasto

Sem categorização e visualização analítica, fica difícil identificar tendências de consumo e pontos de ajuste.

Com categorias e gráficos no dashboard, o sistema melhora a leitura de comportamento financeiro no curto prazo, mesmo ainda com dados locais.

### Dificuldade de controle manual

Controle manual costuma ser inconsistente e sujeito a erros de continuidade.

O Meu Controle reduz fricção operacional ao centralizar fluxos em interface única, com atualização imediata da UI e navegação objetiva entre os módulos principais.

---

## 3. Público-alvo

### Público atual (uso pessoal)

No estado atual, o produto está mais aderente a um contexto de uso pessoal/local, pois:

- não há autenticação implementada;
- não há sessão de usuário;
- não há persistência entre sessões/dispositivos.

### Possíveis usuários futuros

Com evolução de backend e persistência real, o produto pode atender:

- usuários individuais que buscam controle financeiro contínuo;
- autônomos/profissionais que precisam organizar entradas e saídas com mais disciplina;
- pessoas que hoje usam planilhas e buscam interface dedicada.

### Expansão para múltiplos usuários (SaaS)

A base arquitetural atual favorece expansão para modelo SaaS multiusuário, desde que sejam incorporadas as camadas ausentes:

- autenticação/autorização;
- backend de domínio;
- banco de dados com persistência;
- isolamento de dados por usuário/conta.

Ou seja, o projeto ainda não é SaaS hoje, mas está estruturalmente bem posicionado para essa evolução.

---

## 4. Proposta de valor

A proposta de valor do Meu Controle, no estágio atual, combina utilidade imediata no frontend com preparação técnica para crescimento.

### Visão clara das finanças

O dashboard concentra indicadores e visualizações em uma leitura única de período, reduzindo dispersão de informações.

### Organização de dados

Transações e categorias possuem fluxos operacionais definidos (listagem, filtros, busca, criação, edição e exclusão local), trazendo mais ordem ao controle financeiro.

### Simplicidade de uso

A navegação global por navbar e a consistência visual entre telas reduzem curva de uso e facilitam operação no dia a dia.

### Base confiável para crescimento

A arquitetura modular, a separação por feature e a stack moderna criam uma fundação técnica confiável para evoluir com backend, persistência e segurança sem ruptura estrutural grande.

---

## 5. Módulos principais do sistema

## Dashboard

**Estado atual: funcional no frontend.**

O módulo entrega:

- cards de resumo do período (resultado, entradas, saídas);
- gráfico de evolução de saldo;
- gráfico de despesas por categoria (donut);
- gráfico de movimentação diária;
- filtro por semana/mês/hoje e seleção de intervalo com calendário.

Observação técnica: os dados são mock/local e parte de projeções é simulada por cálculos client-side.

## Transações

**Estado atual: funcional no frontend (CRUD local em memória).**

O módulo entrega:

- tabela de transações;
- filtros por status;
- busca textual;
- recorte por período;
- paginação local;
- criação, edição e exclusão via modal/formulário.

Observação técnica: não há persistência durável; reload restaura dados mock iniciais.

## Categorias

**Estado atual: funcional no frontend (CRUD local em memória).**

O módulo entrega:

- listagem de categorias;
- busca por nome;
- criação, edição e exclusão;
- seleção de cor para identificação.

Observação técnica: alterações ficam na sessão atual e não são persistidas externamente.

## Cartões

**Estado atual: inicial (placeholder).**

Existe rota e screen com título, sem fluxo de negócio implementado para:

- cadastro/edição de cartões;
- faturas e limites;
- fechamento/vencimento;
- integração com transações.

## Agenda

**Estado atual: inicial (placeholder).**

Existe rota e screen com título, sem fluxo implementado para:

- eventos financeiros;
- lembretes;
- agenda operacional com regras de negócio.

## Minha Conta

**Estado atual: inicial (placeholder).**

Existe rota `/account` com tela básica, sem implementação de:

- perfil do usuário;
- preferências;
- segurança de conta;
- fluxo real de autenticação.

Observação adicional: a rota existe, mas não está no menu principal da navbar.

---

## 6. Estado atual do produto

Do ponto de vista técnico, o Meu Controle está em um **MVP frontend estruturado**.

Características objetivas do estado atual:

- principais fluxos de dashboard, transações e categorias funcionam no cliente;
- dados carregados de arquivos mock locais;
- estado gerenciado em memória com hooks React (`useState`, `useMemo`, `useEffect`);
- operações de CRUD locais sem persistência durável;
- ausência de backend funcional no fluxo principal;
- ausência de autenticação funcional (sem login/sessão/logout real).

No código analisado, também não há evidência de consumo de API de negócio (axios/fetch no fluxo principal das features) e não existem handlers de rota backend (`route.ts`) sob `src/app`.

Conclusão técnica desta seção: o produto está maduro em estrutura de frontend, mas ainda não concluiu as camadas de dados e segurança necessárias para operação real em produção.

---

## 7. Diferenciais da base atual

Mesmo em estágio MVP, o projeto apresenta diferenciais importantes.

### Arquitetura modular

A estrutura por domínio em `src/features` facilita evolução incremental e isolamento de responsabilidades por módulo.

### Organização por features

As rotas em `src/app` atuam como wrappers finos para screens, mantendo clareza entre camada de roteamento e camada de composição da tela.

### Separação de responsabilidades

O projeto já separa de forma consistente:

- rota;
- screen;
- componentes da feature;
- componentes compartilhados de UI.

### Documentação já existente

A pasta `docs` cobre stack, arquitetura, módulos, design system, fluxos e limitações, o que reduz risco de desalinhamento técnico no crescimento do produto.

### Design system em evolução

Existe base de componentes reutilizáveis (`Button`, `Input`, `Dialog`, `Calendar`) e padrões visuais já aplicados nos módulos principais.

### Stack moderna

Next.js + React + TypeScript + Tailwind + shadcn/Radix + Recharts formam base atualizada e adequada para evolução de um produto financeiro digital.

---

## 8. Evolução esperada do produto

A evolução natural do Meu Controle é clara e coerente com a base existente.

### Autenticação de usuário

Implementar login, sessão e proteção de rotas para estabelecer contexto real de identidade e segurança.

### Backend

Criar camada de domínio para transações, categorias, dashboard e conta, com contratos estáveis de API e tratamento de erros.

### Banco de dados

Introduzir modelagem de dados financeiros e persistência relacional para garantir continuidade e histórico.

### Persistência real

Garantir que criação, edição e exclusão sobrevivam a recarregamento e sejam compartilhadas entre sessões/dispositivos.

### Histórico financeiro

Evoluir de visão pontual de sessão para visão longitudinal, permitindo acompanhamento confiável de performance financeira ao longo do tempo.

### Evolução dos módulos incompletos

Converter Cartões, Agenda e Minha Conta de placeholders para módulos com regras de negócio, integrados ao restante da jornada.

---

## 9. Conclusão

O Meu Controle já está estruturado como produto digital em termos de arquitetura, organização de código e experiência de frontend.

A base atual é tecnicamente sólida para crescimento: modular, bem documentada, com separação clara de responsabilidades e stack adequada para evolução.

No estado presente, ainda não há backend funcional, persistência durável nem autenticação implementada, o que posiciona o sistema como MVP frontend.

Ainda assim, a fundação existente permite avançar para um SaaS financeiro de forma incremental e com baixo risco de refatoração estrutural grande, desde que as próximas etapas de dados, segurança e domínio sejam implementadas.
