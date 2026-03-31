export type BalanceEvolutionPoint = {
  date: string;
  saldo: number;
};

export type DailyMovementPoint = {
  date: string;
  entradas: number;
  saidas: number;
};

export type ExpenseByCategoryItem = {
  name: string;
  value: number;
  color: string;
};

export const balanceEvolutionData: BalanceEvolutionPoint[] = [
  { date: "2026-03-01", saldo: 1200 },
  { date: "2026-03-05", saldo: 1600 },
  { date: "2026-03-10", saldo: 2100 },
  { date: "2026-03-15", saldo: 1900 },
  { date: "2026-03-20", saldo: 2400 },
  { date: "2026-03-25", saldo: 2750 },
  { date: "2026-03-31", saldo: 3100 },
];

export const dailyMovementData: DailyMovementPoint[] = [
  { date: "2026-03-03", entradas: 300, saidas: 120 },
  { date: "2026-03-04", entradas: 260, saidas: 180 },
  { date: "2026-03-05", entradas: 320, saidas: 140 },
  { date: "2026-03-06", entradas: 220, saidas: 190 },
  { date: "2026-03-07", entradas: 410, saidas: 260 },
  { date: "2026-03-08", entradas: 160, saidas: 120 },
  { date: "2026-03-09", entradas: 80, saidas: 60 },
];

export const expensesByCategory: ExpenseByCategoryItem[] = [
  { name: "Saúde", value: 620, color: "#eab308" },
  { name: "Alimentação", value: 980, color: "#ef4444" },
  { name: "Lazer e Entretenimento", value: 540, color: "#f43f5e" },
  { name: "Transporte", value: 430, color: "#0ea5a4" },
  { name: "Utilidades", value: 760, color: "#22c55e" },
  { name: "Outros", value: 290, color: "#64748b" },
  { name: "Pets", value: 210, color: "#fb923c" },
  { name: "Educação", value: 500, color: "#3b82f6" },
  { name: "Casa", value: 870, color: "#f97316" },
  { name: "Doações", value: 160, color: "#06b6d4" },
];

export const totalPaidExpenses = expensesByCategory.reduce(
  (acc, category) => acc + category.value,
  0
);
