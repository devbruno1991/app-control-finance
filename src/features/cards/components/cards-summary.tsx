const formatBRL = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

type StatItem = {
  title: string;
  value: string;
};

const STATS: StatItem[] = [
  { title: "Cartões cadastrados", value: "0" },
  { title: "Limite total", value: formatBRL(0) },
  { title: "Fatura atual", value: formatBRL(0) },
];

export function CardsSummary() {
  return (
    <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
      {STATS.map((stat) => (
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
