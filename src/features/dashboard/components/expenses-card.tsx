"use client";

import { useMemo, useState } from "react";

import type { ExpenseByCategoryItem } from "@/features/dashboard/dashboard-data";
import ExpensesDonutChart from "@/features/dashboard/components/expenses-donut-chart";

const tabs = ["Pagos", "A Pagar"] as const;
type ExpenseTab = (typeof tabs)[number];

type ExpensesCardProps = {
  data: ExpenseByCategoryItem[];
  total: number;
};

const formatCurrency = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function ExpensesCard({ data, total }: ExpensesCardProps) {
  const [activeTab, setActiveTab] = useState<ExpenseTab>("Pagos");

  const chartData = useMemo(() => {
    if (activeTab === "Pagos") {
      return data;
    }

    return data.map((item) => ({
      ...item,
      value: Math.round(item.value * 0.35),
    }));
  }, [activeTab, data]);

  const chartTotal = useMemo(
    () => chartData.reduce((acc, category) => acc + category.value, 0),
    [chartData]
  );

  const topCategories = useMemo(
    () => [...chartData].sort((a, b) => b.value - a.value).slice(0, 5),
    [chartData]
  );

  return (
    <section className="rounded-xl border border-border/60 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg font-semibold">Despesas</h3>

        <div className="inline-flex w-fit rounded-lg bg-muted p-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                activeTab === tab
                  ? "bg-white text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[320px_1fr] lg:items-center">
        <div className="h-[220px] min-w-0">
          <ExpensesDonutChart data={chartData} total={activeTab === "Pagos" ? total : chartTotal} />
        </div>

        <div className="space-y-2">
          {topCategories.map((category) => {
            const percentage = chartTotal > 0 ? (category.value / chartTotal) * 100 : 0;

            return (
              <div
                key={category.name}
                className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: category.color }}
                    aria-hidden
                  />
                  <span className="text-xs text-slate-700">{category.name}</span>
                </div>

                <div className="text-right">
                  <p className="text-xs font-medium text-slate-800">
                    {formatCurrency(category.value)}
                  </p>
                  <p className="text-[11px] text-slate-500">{percentage.toFixed(1)}%</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
