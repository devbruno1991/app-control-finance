"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type BalanceEvolutionCardProps = {
  data: Array<{
    day: string;
    saldo: number;
  }>;
};

export function BalanceEvolutionCard({ data }: BalanceEvolutionCardProps) {
  return (
    <section className="rounded-xl border border-border/60 bg-white p-4 shadow-sm sm:p-5">
      <h3 className="mb-3 text-lg font-semibold">Evolução do Saldo no Período</h3>

      <div className="h-[220px] min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="balanceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#2563eb" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e5e7eb" />
            <XAxis dataKey="day" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} width={40} />
            <Tooltip
              formatter={(value) => {
                const safeValue = Array.isArray(value) ? Number(value[0]) : Number(value ?? 0);
                return [`R$ ${safeValue.toLocaleString("pt-BR")}`, "Saldo"];
              }}
              labelFormatter={(label) => `Dia ${label}`}
            />
            <Area
              type="monotone"
              dataKey="saldo"
              stroke="#2563eb"
              strokeWidth={2.2}
              fill="url(#balanceFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
