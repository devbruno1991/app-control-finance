"use client";

import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type DailyMovementChartPoint = {
  day: string;
  entradas: number;
  saidas: number;
};

type DailyMovementCardProps = {
  data: DailyMovementChartPoint[];
};

export function DailyMovementCard({ data }: DailyMovementCardProps) {
  const [mode, setMode] = useState<"realizado" | "projetado">("realizado");
  const chartData =
    mode === "projetado"
      ? data.map((item) => ({
          ...item,
          entradas: Math.round(item.entradas * 1.08),
          saidas: Math.round(item.saidas * 1.05),
        }))
      : data;

  return (
    <section className="rounded-xl border border-border/60 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg font-semibold">Movimentação Diária (Entradas e saídas)</h3>

        <div className="inline-flex w-fit rounded-lg bg-muted p-1 text-xs font-medium">
          <button
            onClick={() => setMode("realizado")}
            className={`rounded-md px-3 py-1 transition ${
              mode === "realizado"
                ? "bg-white text-foreground shadow-sm"
                : "text-muted-foreground"
            }`}
          >
            Realizado
          </button>
          <button
            onClick={() => setMode("projetado")}
            className={`rounded-md px-3 py-1 transition ${
              mode === "projetado"
                ? "bg-white text-foreground shadow-sm"
                : "text-muted-foreground"
            }`}
          >
            Projetado
          </button>
        </div>
      </div>

      <div className="h-[230px] min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e5e7eb" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} width={36} />
            <Tooltip
              formatter={(value) => {
                const safe = Array.isArray(value) ? Number(value[0]) : Number(value ?? 0);
                return `R$ ${safe.toLocaleString("pt-BR")}`;
              }}
            />
            <Legend />
            <Bar dataKey="entradas" name="Entradas" fill="#16a34a" radius={[6, 6, 0, 0]} />
            <Bar dataKey="saidas" name="Saídas" fill="#dc2626" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
