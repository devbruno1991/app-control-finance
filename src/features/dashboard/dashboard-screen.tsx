"use client";

import { endOfDay, format, isWithinInterval, parseISO, startOfDay } from "date-fns";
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
import {
  balanceEvolutionData,
  dailyMovementData,
  expensesByCategory,
  totalPaidExpenses,
} from "@/features/dashboard/dashboard-data";

export default function DashboardScreen() {
  const today = new Date();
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

  const filteredBalanceData = useMemo(
    () =>
      balanceEvolutionData
        .filter((point) =>
          isWithinInterval(parseISO(point.date), { start: interval.start, end: interval.end })
        )
        .map((point) => ({
          day: format(parseISO(point.date), "dd"),
          saldo: point.saldo,
        })),
    [interval.end, interval.start]
  );

  const filteredDailyData = useMemo(
    () =>
      dailyMovementData
        .filter((point) =>
          isWithinInterval(parseISO(point.date), { start: interval.start, end: interval.end })
        )
        .map((point) => ({
          day: format(parseISO(point.date), "EEE", { locale: ptBR }).replace(".", ""),
          entradas: point.entradas,
          saidas: point.saidas,
        })),
    [interval.end, interval.start]
  );

  const totals = useMemo(() => {
    const entradas = filteredDailyData.reduce((acc, point) => acc + point.entradas, 0);
    const saidas = filteredDailyData.reduce((acc, point) => acc + point.saidas, 0);

    return {
      entradasRealizado: entradas,
      entradasPrevisto: Math.round(entradas * 1.12),
      saidasRealizado: saidas,
      saidasPrevisto: Math.round(saidas * 1.09),
      result: entradas - saidas,
    };
  }, [filteredDailyData]);

  const periodLabel = `${format(periodSelection.range.from, "dd 'de' MMM", {
    locale: ptBR,
  })} - ${format(periodSelection.range.to, "dd 'de' MMM", { locale: ptBR })}`;

  return (
    <div className="space-y-4 md:space-y-5">
      <PeriodHeader onChange={setPeriodSelection} />

      <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-[1fr_1.7fr]">
        <DashboardSummaryCards
          periodLabel={periodLabel}
          result={totals.result}
          entradasRealizado={totals.entradasRealizado}
          entradasPrevisto={totals.entradasPrevisto}
          saidasRealizado={totals.saidasRealizado}
          saidasPrevisto={totals.saidasPrevisto}
        />

        <div className="space-y-4 md:space-y-5">
          <BalanceEvolutionCard data={filteredBalanceData} />
          <ExpensesCard data={expensesByCategory} total={totalPaidExpenses} />
          <DailyMovementCard data={filteredDailyData} />
        </div>
      </div>
    </div>
  );
}