"use client";

import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const WEEKDAY_LABELS = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"] as const;

type AgendaCalendarCardProps = {
  currentMonth: Date;
  selectedDate: Date;
  datesWithEvents: Set<string>;
  onMonthChange: (month: Date) => void;
  onSelectDate: (date: Date) => void;
  onToday: () => void;
};

function calendarGridDays(month: Date) {
  const start = startOfWeek(startOfMonth(month), { weekStartsOn: 0 });
  const end = endOfWeek(endOfMonth(month), { weekStartsOn: 0 });
  return eachDayOfInterval({ start, end });
}

export function AgendaCalendarCard({
  currentMonth,
  selectedDate,
  datesWithEvents,
  onMonthChange,
  onSelectDate,
  onToday,
}: AgendaCalendarCardProps) {
  const monthStart = startOfMonth(currentMonth);
  const monthLabel = format(monthStart, "MMMM 'de' yyyy", { locale: ptBR });
  const days = calendarGridDays(currentMonth);

  return (
    <section className="rounded-xl border border-border/60 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            className="shrink-0"
            aria-label="Mês anterior"
            onClick={() => onMonthChange(subMonths(monthStart, 1))}
          >
            <ChevronLeft className="size-4" />
          </Button>
          <h2 className="min-w-0 text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
            {monthLabel}
          </h2>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            className="shrink-0"
            aria-label="Próximo mês"
            onClick={() => onMonthChange(addMonths(monthStart, 1))}
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full shrink-0 sm:w-auto"
          onClick={onToday}
        >
          Hoje
        </Button>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-px overflow-hidden rounded-lg border border-border/50 bg-border/50">
        {WEEKDAY_LABELS.map((label) => (
          <div
            key={label}
            className="bg-slate-50 py-2 text-center text-xs font-semibold text-slate-500"
          >
            {label}
          </div>
        ))}
        {days.map((day) => {
          const inMonth = isSameMonth(day, monthStart);
          const selected = isSameDay(day, selectedDate);
          const dayKey = format(day, "yyyy-MM-dd");
          const hasEvents = datesWithEvents.has(dayKey);

          return (
            <button
              key={dayKey}
              type="button"
              onClick={() => onSelectDate(day)}
              className={cn(
                "relative min-h-10 bg-white py-2 text-center text-sm font-medium transition-colors hover:bg-slate-50 sm:min-h-12",
                !inMonth && "text-slate-300",
                inMonth && "text-slate-800",
                hasEvents && inMonth && !selected && "bg-slate-50",
                selected &&
                  inMonth &&
                  "bg-slate-900 text-white hover:bg-slate-900 hover:text-white",
                selected && !inMonth && "bg-slate-200 text-slate-700",
              )}
            >
              <span className="relative z-10">{format(day, "d")}</span>
              {hasEvents ? (
                <span
                  className={cn(
                    "absolute bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full",
                    selected ? "bg-white/85" : "bg-emerald-500"
                  )}
                  aria-hidden
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}
