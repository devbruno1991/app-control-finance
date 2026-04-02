# Design System e Padrões de UI - Meu Controle

## 1. Direção Visual do Produto

O produto segue uma direção visual **moderna, limpa e profissional**, adequada para contexto financeiro.

Características observadas no código atual:

- base neutra com alto contraste para leitura de dados (fundos claros, texto escuro);
- uso consistente de bordas suaves (`rounded-lg` / `rounded-xl`) e sombras discretas;
- foco em densidade informacional controlada (cards, tabelas e filtros com espaçamento equilibrado);
- linguagem visual próxima de fintech/SaaS: objetiva, sem excesso de elementos decorativos.

No geral, a direção está coerente com um produto financeiro que prioriza clareza.

Essa direção visual está alinhada com produtos financeiros modernos, onde confiabilidade, clareza e previsibilidade são prioridades de design.

## 2. Princípios de UX

Princípios já refletidos no estado atual da interface:

- **clareza de informação**: títulos e subtítulos curtos, labels diretos;
- **hierarquia visual**: cabeçalhos, cards de resumo e blocos principais bem separados;
- **facilidade de leitura**: tipografia legível, contraste e espaçamento adequados;
- **foco em dados financeiros**: valores monetários com formatação pt-BR, status e categorias visíveis;
- **experiência fluida**: filtros, busca, paginação e modais com resposta imediata no cliente.

## 3. Componentes Base (UI)

### Button

- componente base em `src/components/ui/button.tsx` (variações de `variant` e `size`);
- usado em dashboard, transações e categorias;
- padroniza interação primária/secundária e estados (hover, focus, disabled, invalid).

### Input

- componente base em `src/components/ui/input.tsx`;
- usado principalmente no formulário de transações;
- garante comportamento consistente de campo e foco/acessibilidade.

### Dialog

- componente base em `src/components/ui/dialog.tsx` (Radix + estilos próprios);
- usado para criar/editar transações e categorias;
- padroniza overlay, container, header/footer e fechamento.

### Calendar

- componente em `src/components/ui/calendar.tsx` sobre `react-day-picker`;
- usado no seletor de período (`PeriodHeader`);
- já possui customização visual para range de datas e locale pt-BR.

### Table

- componente base existe em `src/components/ui/table.tsx`;
- **não há uso atual desse componente nas features**;
- a tabela de transações usa HTML + classes próprias.

### Padronização atual

A base de componentes está bem montada, porém a adoção é parcial.  
Para padronizar melhor, o ideal é aumentar o uso dos componentes `ui/*` em toda a aplicação.

## 4. Padrões de Layout

Padrões observados:

- layout global em `layout.tsx` com container central (`max-w-7xl`, `px-4`, `py-6`);
- telas estruturadas por seções com `space-y-*` e blocos em `bg-white` com borda;
- uso forte de cards e painéis (`rounded-xl`, `border`, `shadow-sm`);
- grids responsivos no dashboard (`grid-cols-1` com variação para `lg`);
- consistência de espaçamento entre elementos (`gap-*`, `p-*`, `py-*`).

Resultado: boa consistência macro entre páginas principais.

## 5. Padrões de Dashboard

No dashboard, a UI segue um padrão sólido para dados financeiros:

- **cards de resumo** com destaque de resultado e detalhes de entradas/saídas;
- **gráficos Recharts** (área, barras e donut) para leitura rápida;
- **hierarquia de dados**: filtro de período no topo -> resumo -> visualizações analíticas;
- **uso de cores semânticas**:
  - verde para entradas/positivo;
  - vermelho para saídas/negativo;
  - tons neutros para contexto e suporte.

Ponto forte: organização facilita leitura executiva do período.

## 6. Padrões de Tabelas

A listagem de transações hoje inclui:

- tabela com colunas essenciais (descrição, valor, categoria, tipo, status, data, ações);
- filtros por status;
- busca textual por descrição/categoria;
- paginação com anterior/próximo e indicador de página.

Ponto de atenção de design system:

- a estrutura da tabela está consistente visualmente, mas foi implementada manualmente;
- como já existe `ui/table`, vale migrar para o componente base para reduzir divergências futuras.

## 7. Padrões de Formulários

Padrão atual dos formulários:

- organização por blocos verticais com `label + campo + mensagem de erro`;
- validação local/manual no formulário de transações;
- feedback visual com `aria-invalid` e mensagens em vermelho;
- uso de modal (`Dialog`) para contexto de criação/edição sem trocar de página.

O que está menos padronizado hoje:

- parte dos campos usa `Input` do design system;
- parte usa elementos HTML estilizados localmente (`select`, `input` nativo em categorias).

Direção recomendada: unificar componentes de campo para manter consistência total.

## 8. Responsividade

Comportamento responsivo observado:

- layouts com breakpoints (`sm`, `md`, `lg`, `xl`) aplicados nas telas;
- dashboard adapta grid para coluna única em telas menores;
- tabela de transações usa `overflow-x-auto` para suportar largura mínima;
- navbar possui menu desktop e versão mobile com toggle (`☰`).

O comportamento mobile está funcional e coerente para o estágio atual.

## 9. Consistência Visual

A consistência visual já é boa em estrutura, mas ainda não completa em nível de sistema.
A consistência visual é sólida em nível estrutural, porém ainda não está completamente consolidada como um design system formalizado.

Consistências atuais:

- paleta neutra com cores semânticas para dados financeiros;
- padrões de borda, raio e sombra semelhantes nas telas;
- tipografia e espaçamentos razoavelmente uniformes.

Inconsistências atuais:

- coexistência de componentes `ui/*` e elementos HTML estilizados por tela;
- `ui/table`, `ui/card`, `ui/tabs`, `ui/dropdown-menu` existem, mas não estão adotados nas features atuais.

Importância da reutilização:

- reduz variação visual;
- acelera desenvolvimento;
- facilita manutenção e evolução do produto.

## 10. Melhorias Futuras

Melhorias práticas recomendadas para elevar o design system:

- **Design tokens formais**: consolidar escala de cores, tipografia, espaçamento e raio em um guia interno;
- **Padronização de cores financeiras**: definir semântica fixa (sucesso, alerta, erro, info, neutro) aplicada em todos os módulos;
- **Dark mode**: já há variáveis `.dark` em `globals.css`, mas falta ativação funcional e validação completa de contraste;
- **Sistema de temas**: separar claramente tema de marca e tema funcional (modo claro/escuro);
- **Maior reutilização de componentes**:
  - migrar tabela para `ui/table`;
  - criar componentes de formulário padronizados (ex.: `Select`, `Field`, `FormError`);
  - reduzir estilos duplicados em features.

Com esses passos, o produto ganha previsibilidade visual e escalabilidade de UI para crescimento futuro.

## 11. Conclusão

O design system do Meu Controle já apresenta uma base consistente, com uso de componentes reutilizáveis, padrões visuais definidos e boa organização estrutural.

Apesar de ainda existir variação na adoção dos componentes base, a arquitetura atual já permite evolução para um design system mais formal, com maior padronização e previsibilidade.

Com a consolidação dos componentes, definição de tokens e expansão para temas (como dark mode), o produto tem potencial para alcançar um nível visual comparável a fintechs modernas.