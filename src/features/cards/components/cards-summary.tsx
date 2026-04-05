import { useMemo } from "react";

import { useFinanceStore } from "@/store/use-finance-store";

const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

type StatItem = {
  title: string;
  value: string;
};

export function CardsSummary() {
  const cards = useFinanceStore((state) => state.cards);

  const stats = useMemo<StatItem[]>(() => {
    const totalCards = cards.length;
    const totalLimit = cards.reduce((acc, card) => acc + card.limit, 0);

    return [
      { title: "Cartões cadastrados", value: String(totalCards) },
      { title: "Limite total", value: formatBRL(totalLimit) },
      { title: "Fatura atual", value: formatBRL(0) },
    ];
  }, [cards]);

  return (
    <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
      {stats.map((stat) => (
        <section
          key={stat.title}
          className="rounded-xl border border-border/60 bg-white p-3 shadow-sm sm:p-4"
        >
          <h3 className="text-xs font-medium text-slate-500">{stat.title}</h3>
          <p className="mt-1 text-xl font-bold tabular-nums tracking-tight text-slate-800 sm:text-2xl">
            {stat.value}
          </p>
        </section>
      ))}
    </div>
  );
}
