"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import type { ExpenseByCategoryItem } from "@/features/dashboard/dashboard-data";

type ExpensesDonutChartProps = {
  data: ExpenseByCategoryItem[];
  total: number;
};

const formatCurrency = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function ExpensesDonutChart({ data, total }: ExpensesDonutChartProps) {
  return (
    <div className="relative h-full w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={70}
            outerRadius={108}
            paddingAngle={2}
            strokeWidth={0}
          >
            {data.map((item) => (
              <Cell key={item.name} fill={item.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">Total</p>
          <p className="text-base font-semibold text-slate-800">{formatCurrency(total)}</p>
        </div>
      </div>
    </div>
  );
}
