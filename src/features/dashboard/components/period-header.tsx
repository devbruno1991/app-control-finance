"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  addMonths,
  endOfDay,
  endOfMonth,
  endOfWeek,
  format,
  startOfDay,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import type { DateRange } from "react-day-picker";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";

type ViewMode = "week" | "month" | "today";
type Range = { from: Date; to: Date };

export type PeriodSelection = {
  currentMonth: Date;
  range: Range;
  viewMode: ViewMode;
};

type PeriodHeaderProps = {
  value?: PeriodSelection;
  onChange?: (selection: PeriodSelection) => void;
};

export function PeriodHeader({ value, onChange }: PeriodHeaderProps) {
  const today = new Date();
  const containerRef = useRef<HTMLDivElement>(null);
  const isSyncingFromValueRef = useRef(false);
  const initialSelection = value ?? {
    currentMonth: startOfMonth(today),
    range: {
      from: startOfMonth(today),
      to: endOfMonth(today),
    },
    viewMode: "month" as ViewMode,
  };

  const [currentMonth, setCurrentMonth] = useState(initialSelection.currentMonth);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>(initialSelection.viewMode);
  const [range, setRange] = useState(initialSelection.range);

  // IMPORTANTE: sincroniza do pai apenas quando `value` mudar.
  useEffect(() => {
    if (!value) return;

    const sameCurrentMonth = value.currentMonth.getTime() === currentMonth.getTime();
    const sameViewMode = value.viewMode === viewMode;
    const sameRangeFrom = value.range.from.getTime() === range.from.getTime();
    const sameRangeTo = value.range.to.getTime() === range.to.getTime();

    if (sameCurrentMonth && sameViewMode && sameRangeFrom && sameRangeTo) {
      return;
    }

    isSyncingFromValueRef.current = true;
    setCurrentMonth(value.currentMonth);
    setViewMode(value.viewMode);
    setRange(value.range);
  }, [value]);

  const rangeLabel = `${format(range.from, "dd/MM/yyyy", { locale: ptBR })} até ${format(
    range.to,
    "dd/MM/yyyy",
    { locale: ptBR }
  )}`;

  const selectedRange: DateRange = useMemo(
    () => ({
      from: range.from,
      to: range.to,
    }),
    [range.from, range.to]
  );

  useEffect(() => {
    if (!isCalendarOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      if (!el.contains(event.target as Node)) {
        setIsCalendarOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [isCalendarOpen]);

  const handlePrevMonth = () => {
    const next = subMonths(currentMonth, 1);
    setCurrentMonth(next);

    if (viewMode === "month") {
      setRange({
        from: startOfMonth(next),
        to: endOfMonth(next),
      });
    }
  };

  const handleNextMonth = () => {
    const next = addMonths(currentMonth, 1);
    setCurrentMonth(next);

    if (viewMode === "month") {
      setRange({
        from: startOfMonth(next),
        to: endOfMonth(next),
      });
    }
  };

  const handleModeChange = (mode: ViewMode) => {
    setViewMode(mode);

    if (mode === "today") {
      setRange({
        from: startOfDay(today),
        to: startOfDay(today),
      });
      setCurrentMonth(startOfMonth(today));
      return;
    }

    if (mode === "week") {
      setRange({
        from: startOfWeek(today, { weekStartsOn: 1 }),
        to: endOfWeek(today, { weekStartsOn: 1 }),
      });
      setCurrentMonth(startOfMonth(today));
      return;
    }

    setRange({
      from: startOfMonth(currentMonth),
      to: endOfMonth(currentMonth),
    });
  };

  useEffect(() => {
    if (isSyncingFromValueRef.current) {
      isSyncingFromValueRef.current = false;
      return;
    }

    onChange?.({
      currentMonth,
      range,
      viewMode,
    });
  }, [currentMonth, range, viewMode, onChange]);

  return (
    <div
      ref={containerRef}
      className="relative rounded-xl border border-border/70 bg-white p-3 shadow-sm sm:p-4"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-md p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
            aria-label="Mês anterior"
            onClick={handlePrevMonth}
          >
            <ChevronLeft className="size-4" />
          </button>

          <h2 className="text-lg font-semibold capitalize sm:text-xl">
            {format(currentMonth, "MMMM", { locale: ptBR })}
          </h2>

          <button
            type="button"
            className="rounded-md p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
            aria-label="Próximo mês"
            onClick={handleNextMonth}
          >
            <ChevronRight className="size-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg bg-muted p-1 text-xs font-medium sm:text-sm">
            <button
              type="button"
              onClick={() => handleModeChange("week")}
              className={`rounded-md px-3 py-1 transition ${
                viewMode === "week"
                  ? "bg-white text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Semana
            </button>

            <button
              type="button"
              onClick={() => handleModeChange("month")}
              className={`rounded-md px-3 py-1 transition ${
                viewMode === "month"
                  ? "bg-white text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Mês
            </button>

            <button
              type="button"
              onClick={() => handleModeChange("today")}
              className={`rounded-md px-3 py-1 transition ${
                viewMode === "today"
                  ? "bg-white text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Hoje
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsCalendarOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-1.5 text-xs text-muted-foreground sm:text-sm"
            aria-expanded={isCalendarOpen}
            aria-haspopup="dialog"
          >
            <CalendarDays className="size-4" />
            {rangeLabel}
          </button>
        </div>
      </div>

      {isCalendarOpen && (
        <div className="absolute right-0 top-14 z-20 w-max max-w-[min(17.5rem,calc(100vw-1rem))] rounded-xl border border-border bg-white p-1.5 shadow-xl">
          <Calendar
            mode="range"
            selected={selectedRange}
            onSelect={(next) => {
              if (!next?.from) return;

              const end = next.to ?? next.from;

              setRange({
                from: startOfDay(next.from),
                to: endOfDay(end),
              });

              setCurrentMonth(startOfMonth(next.from));
            }}
            month={currentMonth}
            onMonthChange={setCurrentMonth}
            locale={ptBR}
            weekStartsOn={1}
            numberOfMonths={1}
          />

          <div className="mt-2 flex justify-end border-t border-border pt-2">
            <Button
              type="button"
              size="sm"
              onClick={() => setIsCalendarOpen(false)}
            >
              Aplicar
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}