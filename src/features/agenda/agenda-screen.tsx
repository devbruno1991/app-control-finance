"use client";

import { format, isSameMonth, startOfMonth } from "date-fns";
import { useCallback, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { type AgendaEvent, useFinanceStore } from "@/store/use-finance-store";

import { AddAgendaEventDialog } from "./components/add-agenda-event-dialog";
import { AgendaCalendarCard } from "./components/agenda-calendar-card";
import { AgendaDayDetailsCard } from "./components/agenda-day-details-card";

export default function AgendaScreen() {
  const agendaEvents = useFinanceStore((state) => state.agendaEvents);
  const deleteAgendaEvent = useFinanceStore((state) => state.deleteAgendaEvent);
  const [currentMonth, setCurrentMonth] = useState(() => startOfMonth(new Date()));
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [isAddEventOpen, setIsAddEventOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<AgendaEvent | null>(null);

  const handleToday = useCallback(() => {
    const today = new Date();
    setCurrentMonth(startOfMonth(today));
    setSelectedDate(today);
  }, []);

  const selectedDateKey = useMemo(() => format(selectedDate, "yyyy-MM-dd"), [selectedDate]);
  const selectedDateEvents = useMemo(
    () => agendaEvents.filter((event) => event.date === selectedDateKey),
    [agendaEvents, selectedDateKey]
  );
  const datesWithEvents = useMemo(() => {
    const eventDates = new Set<string>();
    for (const event of agendaEvents) {
      if (event.date) {
        eventDates.add(event.date);
      }
    }
    return eventDates;
  }, [agendaEvents]);

  const handleDeleteEvent = useCallback(
    (event: AgendaEvent) => {
      const confirmed = window.confirm(`Deseja realmente excluir o evento "${event.title}"?`);
      if (!confirmed) return;

      deleteAgendaEvent(event.id);
    },
    [deleteAgendaEvent]
  );

  return (
    <div className="space-y-4 md:space-y-5">
      <header className="space-y-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Minha Agenda</h1>
          <p className="max-w-2xl text-sm text-slate-500">
            Verifique seus compromissos e afazeres. Você pode integrar sua agenda do Google na aba{" "}
            <span className="font-medium text-slate-600">Integrações</span>, em{" "}
            <span className="font-medium text-slate-600">Minha Conta</span>.
          </p>
        </div>
        <Button
          type="button"
          variant="default"
          size="lg"
          className="h-auto w-full rounded-lg px-4 py-2 text-sm font-medium shadow-sm sm:w-auto"
          onClick={() => setIsAddEventOpen(true)}
        >
          + Novo evento
        </Button>
      </header>

      <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <AgendaCalendarCard
          currentMonth={currentMonth}
          selectedDate={selectedDate}
          datesWithEvents={datesWithEvents}
          onMonthChange={(month) => setCurrentMonth(startOfMonth(month))}
          onSelectDate={(date) => {
            setSelectedDate(date);
            if (!isSameMonth(date, currentMonth)) {
              setCurrentMonth(startOfMonth(date));
            }
          }}
          onToday={handleToday}
        />
        <AgendaDayDetailsCard
          selectedDate={selectedDate}
          events={selectedDateEvents}
          onEditEvent={(event) => setEditingEvent(event)}
          onDeleteEvent={handleDeleteEvent}
        />
      </div>

      <AddAgendaEventDialog
        key={selectedDateKey}
        open={isAddEventOpen}
        onOpenChange={setIsAddEventOpen}
        defaultDate={selectedDateKey}
      />

      <AddAgendaEventDialog
        key={editingEvent ? `edit-${editingEvent.id}` : "edit-empty"}
        open={editingEvent !== null}
        onOpenChange={(open) => {
          if (!open) {
            setEditingEvent(null);
          }
        }}
        defaultDate={editingEvent?.date ?? selectedDateKey}
        mode="edit"
        initialEvent={editingEvent}
      />
    </div>
  );
}
