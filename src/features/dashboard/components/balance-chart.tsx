"use client";

import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Props = {
  data: {
    date: string;
    saldo: number;
  }[];
};

export default function BalanceChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <XAxis dataKey="date" />
        <Tooltip
          formatter={(value) => {
            const safeValue = Array.isArray(value) ? Number(value[0]) : Number(value ?? 0);
            return [`R$ ${safeValue.toLocaleString("pt-BR")}`, "Saldo"];
          }}
        />
        <Line
          type="monotone"
          dataKey="saldo"
          stroke="#22c55e"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}