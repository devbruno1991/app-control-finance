"use client";

import { isSameMonth, startOfMonth } from "date-fns";
import { useCallback, useState } from "react";

import { AgendaCalendarCard } from "./components/agenda-calendar-card";
import { AgendaDayDetailsCard } from "./components/agenda-day-details-card";

const INITIAL_MONTH = new Date(2026, 2, 1);
const INITIAL_SELECTED = new Date(2026, 2, 9);

export default function AgendaScreen() {
  const [currentMonth, setCurrentMonth] = useState(() => startOfMonth(INITIAL_MONTH));
  const [selectedDate, setSelectedDate] = useState(() => new Date(INITIAL_SELECTED));

  const handleToday = useCallback(() => {
    const today = new Date();
    setCurrentMonth(startOfMonth(today));
    setSelectedDate(today);
  }, []);

  return (
    <div className="space-y-4 md:space-y-5">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Minha Agenda</h1>
        <p className="max-w-2xl text-sm text-slate-500">
          Verifique seus compromissos e afazeres. Você pode integrar sua agenda do Google na aba{" "}
          <span className="font-medium text-slate-600">Integrações</span>, em{" "}
          <span className="font-medium text-slate-600">Minha Conta</span>.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <AgendaCalendarCard
          currentMonth={currentMonth}
          selectedDate={selectedDate}
          onMonthChange={(month) => setCurrentMonth(startOfMonth(month))}
          onSelectDate={(date) => {
            setSelectedDate(date);
            if (!isSameMonth(date, currentMonth)) {
              setCurrentMonth(startOfMonth(date));
            }
          }}
          onToday={handleToday}
        />
        <AgendaDayDetailsCard selectedDate={selectedDate} />
      </div>
    </div>
  );
}
