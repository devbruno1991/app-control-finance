import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type DetailLine = {
  label: string;
  value: string;
  tone?: "neutral" | "positive" | "negative";
};

type SummaryCardProps = {
  title: string;
  value?: string;
  valueClassName?: string;
  subtitle?: string;
  badge?: ReactNode;
  details?: DetailLine[];
};

export default function SummaryCard({
  title,
  value,
  valueClassName,
  subtitle,
  badge,
  details,
}: SummaryCardProps) {
  const toneClass = (tone: DetailLine["tone"]) =>
    tone === "positive"
      ? "text-emerald-600"
      : tone === "negative"
        ? "text-red-600"
        : "text-muted-foreground";

  return (
    <section className="rounded-xl border border-border/60 bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-700 sm:text-lg">{title}</h3>
        {badge}
      </div>

      {value && (
        <p className={cn("text-4xl font-bold tracking-tight text-slate-800", valueClassName)}>
          {value}
        </p>
      )}

      {subtitle && <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>}

      {details && details.length > 0 && (
        <div className="mt-2 space-y-2">
          {details.map((line) => (
            <div key={line.label} className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground sm:text-sm">{line.label}</p>
              <p className={cn("text-sm font-semibold sm:text-base", toneClass(line.tone))}>
                {line.value}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
