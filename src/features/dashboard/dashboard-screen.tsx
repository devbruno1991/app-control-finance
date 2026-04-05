"use client";

import { endOfDay, format, startOfDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useMemo, useState } from "react";

import { BalanceEvolutionCard } from "@/features/dashboard/components/balance-evolution-card";
import { DailyMovementCard } from "@/features/dashboard/components/daily-movement-card";
import { ExpensesCard } from "@/features/dashboard/components/expenses-card";
import {
  type PeriodSelection,
  PeriodHeader,
} from "@/features/dashboard/components/period-header";
import DashboardSummaryCards from "@/features/dashboard/components/dashboard-summary-cards";
import { buildDashboardData } from "@/features/dashboard/dashboard-helpers";
import { useFinanceStore } from "@/store/use-finance-store";

export default function DashboardScreen() {
  const today = new Date();
  const transactions = useFinanceStore((state) => state.transactions);
  const categories = useFinanceStore((state) => state.categories);
  const [periodSelection, setPeriodSelection] = useState<PeriodSelection>({
    currentMonth: today,
    range: {
      from: startOfDay(today),
      to: endOfDay(today),
    },
    viewMode: "today",
  });

  const interval = useMemo(
    () => ({
      start: startOfDay(periodSelection.range.from),
      end: endOfDay(periodSelection.range.to),
    }),
    [periodSelection.range.from, periodSelection.range.to]
  );

  const dashboardData = useMemo(
    () => buildDashboardData(transactions, categories, interval),
    [categories, interval, transactions]
  );

  const periodLabel = `${format(periodSelection.range.from, "dd 'de' MMM", {
    locale: ptBR,
  })} - ${format(periodSelection.range.to, "dd 'de' MMM", { locale: ptBR })}`;

  return (
    <div className="space-y-4 md:space-y-5">
      <PeriodHeader onChange={setPeriodSelection} />

      <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-[1fr_1.7fr]">
        <DashboardSummaryCards
          periodLabel={periodLabel}
          result={dashboardData.totals.result}
          entradasRealizado={dashboardData.totals.entradasRealizado}
          entradasPrevisto={dashboardData.totals.entradasPrevisto}
          saidasRealizado={dashboardData.totals.saidasRealizado}
          saidasPrevisto={dashboardData.totals.saidasPrevisto}
        />

        <div className="space-y-4 md:space-y-5">
          <BalanceEvolutionCard data={dashboardData.balanceEvolution} />
          <ExpensesCard data={dashboardData.expensesByCategory} total={dashboardData.totalExpenses} />
          <DailyMovementCard data={dashboardData.dailyMovement} />
        </div>
      </div>
    </div>
  );
}