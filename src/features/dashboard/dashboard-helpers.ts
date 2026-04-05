import { format, isValid, isWithinInterval, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";

import type { ExpenseByCategoryItem } from "@/features/dashboard/dashboard-data";
import type { Category } from "@/features/categories/categories-data";
import type { TransactionItem } from "@/features/transactions/transactions-data";

type DateInterval = {
  start: Date;
  end: Date;
};

type DashboardMetrics = {
  result: number;
  entradasRealizado: number;
  entradasPrevisto: number;
  saidasRealizado: number;
  saidasPrevisto: number;
};

type DailyMovementChartPoint = {
  day: string;
  entradas: number;
  saidas: number;
};

type BalanceEvolutionChartPoint = {
  day: string;
  saldo: number;
};

type DashboardComputedData = {
  totals: DashboardMetrics;
  dailyMovement: DailyMovementChartPoint[];
  expensesByCategory: ExpenseByCategoryItem[];
  totalExpenses: number;
  balanceEvolution: BalanceEvolutionChartPoint[];
};

const fallbackCategoryName = "Sem categoria";
const fallbackCategoryColor = "#94a3b8";

export function buildDashboardData(
  transactions: TransactionItem[],
  categories: Category[],
  interval: DateInterval
): DashboardComputedData {
  const categoriesById = new Map(categories.map((category) => [category.id, category]));

  const inPeriod = transactions.filter((transaction) => {
    const date = parseISO(transaction.date);
    return isValid(date) && isWithinInterval(date, interval);
  });

  const totals = inPeriod.reduce<DashboardMetrics>(
    (acc, transaction) => {
      const amount = Number(transaction.amount) || 0;

      if (transaction.type === "Entrada" && transaction.status === "Recebido") {
        acc.entradasRealizado += amount;
      } else if (transaction.type === "Entrada" && transaction.status === "A receber") {
        acc.entradasPrevisto += amount;
      } else if (transaction.type === "Saida" && transaction.status === "Pago") {
        acc.saidasRealizado += amount;
      } else if (transaction.type === "Saida" && transaction.status === "A pagar") {
        acc.saidasPrevisto += amount;
      }

      return acc;
    },
    {
      result: 0,
      entradasRealizado: 0,
      entradasPrevisto: 0,
      saidasRealizado: 0,
      saidasPrevisto: 0,
    }
  );

  totals.result =
    totals.entradasRealizado + totals.entradasPrevisto - totals.saidasRealizado - totals.saidasPrevisto;

  const dailyMap = new Map<string, { entradas: number; saidas: number }>();

  for (const transaction of inPeriod) {
    const current = dailyMap.get(transaction.date) ?? { entradas: 0, saidas: 0 };
    const amount = Number(transaction.amount) || 0;

    if (transaction.type === "Entrada") {
      current.entradas += amount;
    } else {
      current.saidas += amount;
    }

    dailyMap.set(transaction.date, current);
  }

  const orderedDates = [...dailyMap.keys()].sort((a, b) => a.localeCompare(b));

  const dailyMovement: DailyMovementChartPoint[] = orderedDates.map((date) => {
    const values = dailyMap.get(date) ?? { entradas: 0, saidas: 0 };
    const parsed = parseISO(date);

    return {
      day: isValid(parsed) ? format(parsed, "EEE", { locale: ptBR }).replace(".", "") : date,
      entradas: values.entradas,
      saidas: values.saidas,
    };
  });

  const expenseByCategoryMap = new Map<string, number>();

  for (const transaction of inPeriod) {
    if (transaction.type !== "Saida") continue;

    const current = expenseByCategoryMap.get(transaction.categoryId) ?? 0;
    expenseByCategoryMap.set(transaction.categoryId, current + (Number(transaction.amount) || 0));
  }

  const expensesByCategory: ExpenseByCategoryItem[] = [...expenseByCategoryMap.entries()]
    .map(([categoryId, value]) => {
      const category = categoriesById.get(categoryId);

      return {
        name: category?.name ?? fallbackCategoryName,
        color: category?.color ?? fallbackCategoryColor,
        value,
      };
    })
    .sort((a, b) => b.value - a.value);

  const totalExpenses = expensesByCategory.reduce((acc, item) => acc + item.value, 0);

  let runningBalance = 0;
  const balanceEvolution: BalanceEvolutionChartPoint[] = orderedDates.map((date) => {
    const values = dailyMap.get(date) ?? { entradas: 0, saidas: 0 };
    runningBalance += values.entradas - values.saidas;

    const parsed = parseISO(date);
    return {
      day: isValid(parsed) ? format(parsed, "dd") : date,
      saldo: runningBalance,
    };
  });

  return {
    totals,
    dailyMovement,
    expensesByCategory,
    totalExpenses,
    balanceEvolution,
  };
}
