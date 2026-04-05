"use client";

import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { MessageCircle, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  type AgendaEvent,
  type AgendaEventStatus,
  type AgendaEventType,
} from "@/store/use-finance-store";

type AgendaDayDetailsCardProps = {
  selectedDate: Date;
  events: AgendaEvent[];
  onEditEvent: (event: AgendaEvent) => void;
  onDeleteEvent: (event: AgendaEvent) => void;
};

const typeLabel: Record<AgendaEventType, string> = {
  evento: "Evento",
  lembrete: "Lembrete",
  financeiro: "Financeiro",
};

const statusLabel: Record<AgendaEventStatus, string> = {
  ativo: "Ativo",
  concluido: "Concluído",
};

export function AgendaDayDetailsCard({
  selectedDate,
  events,
  onEditEvent,
  onDeleteEvent,
}: AgendaDayDetailsCardProps) {
  const title = format(selectedDate, "d 'de' MMMM", { locale: ptBR });

  return (
    <section className="rounded-xl border border-border/60 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="text-lg font-semibold tracking-tight text-slate-900">{title}</h2>

      {events.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">Nenhum evento neste dia</p>
      ) : (
        <div className="mt-3 space-y-2">
          {events.map((event) => (
            <div
              key={event.id}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-medium text-slate-900">{event.title}</h3>
                <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                  {statusLabel[event.status]}
                </span>
              </div>

              {event.description ? (
                <p className="mt-1 text-xs text-slate-600">{event.description}</p>
              ) : null}

              <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-slate-500">
                {typeLabel[event.type]}
              </p>

              <div className="mt-2 flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-[11px]"
                  onClick={() => onEditEvent(event)}
                >
                  <Pencil className="mr-1 size-3" />
                  Editar
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-[11px]"
                  onClick={() => onDeleteEvent(event)}
                >
                  <Trash2 className="mr-1 size-3" />
                  Excluir
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 flex gap-3 rounded-lg border border-emerald-500/20 bg-emerald-50/80 p-4">
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm"
          aria-hidden
        >
          <MessageCircle className="size-5" strokeWidth={2} />
        </span>
        <p className="text-sm leading-relaxed text-slate-700">
          Converse com seu assessor para criar, excluir e editar eventos
        </p>
      </div>
    </section>
  );
}
