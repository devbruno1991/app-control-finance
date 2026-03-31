import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import SummaryCard from "./summary-card";

type DashboardSummaryCardsProps = {
  periodLabel: string;
  result: number;
  entradasRealizado: number;
  entradasPrevisto: number;
  saidasRealizado: number;
  saidasPrevisto: number;
};

const formatCurrency = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function DashboardSummaryCards({
  periodLabel,
  result,
  entradasRealizado,
  entradasPrevisto,
  saidasRealizado,
  saidasPrevisto,
}: DashboardSummaryCardsProps) {
  return (
    <div className="space-y-4">
      <SummaryCard
        title="Resultado do Período"
        value={formatCurrency(result)}
        subtitle={periodLabel}
      />

      <SummaryCard
        title="Entradas"
        badge={
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
            <ArrowUpRight className="size-3.5" />
            Receitas
          </span>
        }
        details={[
          {
            label: "Realizado",
            value: formatCurrency(entradasRealizado),
            tone: "positive",
          },
          {
            label: "Previsto (A Receber)",
            value: formatCurrency(entradasPrevisto),
            tone: "neutral",
          },
        ]}
      />

      <SummaryCard
        title="Saídas"
        badge={
          <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">
            <ArrowDownRight className="size-3.5" />
            Despesas
          </span>
        }
        details={[
          {
            label: "Realizado",
            value: formatCurrency(saidasRealizado),
            tone: "negative",
          },
          {
            label: "Previsto (A Pagar)",
            value: formatCurrency(saidasPrevisto),
            tone: "neutral",
          },
        ]}
      />
    </div>
  );
}